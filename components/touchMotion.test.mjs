import test from "node:test";
import assert from "node:assert/strict";
import { dragPreview, travelProgress, travelSeconds } from "./touchMotion.ts";

test("a long flick in either direction still leaves the central crossing for playback", () => {
  for (const height of [568, 740, 844, 932]) {
    for (const dy of [42, 144, height * .85, height]) {
      const preview = dragPreview(dy, height);
      assert.equal(dragPreview(-dy, height), -preview);
      assert(preview > 0 && preview <= .24);
      const duration = travelSeconds(1 - preview);
      assert(duration > 2 && duration <= 2.45);
      assert(preview + (1 - preview) * travelProgress(.5, duration) < .5);
    }
  }
});

test("wall-clock playback is monotone and settles without overshoot at any refresh rate", () => {
  for (const fps of [15, 30, 60, 90, 120]) {
    const duration = travelSeconds(.86);
    let previous = 0;
    for (let frame=0; frame<=Math.ceil(fps*duration); frame++) {
      const value = travelProgress(frame/fps, duration);
      assert(value >= previous && value <= 1);
      previous = value;
    }
    assert.equal(previous, 1);
    assert.equal(travelProgress(duration + 1, duration), 1);
  }
});

test("short cancellations and direct menu jumps have bounded playback", () => {
  assert(travelSeconds(Math.abs(dragPreview(30, 568))) < .35);
  assert(travelSeconds(6) < 3.2);
});

test("opening glides keep speed continuous through both camera ramp joins", () => {
  const sample = u => travelProgress(u, 1, true);
  assert.equal(sample(0), 0);
  assert.equal(sample(1), 1);
  const h = .0001;
  for (const u of [.21, .68, 1]) {
    const left = (sample(u)-sample(u-h))/h;
    const right = (sample(u+h)-sample(u))/h;
    assert(Math.abs(left-right)<.00001);
  }
  for (const fps of [15, 30, 60, 120]) {
    let prev=0;
    for (let frame=1; frame<=fps; frame++) {
      const p=sample(frame/fps);
      assert(p>prev && p<=1 && (p-prev)*fps<1.27);
      prev=p;
    }
  }
});
