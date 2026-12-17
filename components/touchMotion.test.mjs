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
