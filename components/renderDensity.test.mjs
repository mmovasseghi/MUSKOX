import test from "node:test";
import assert from "node:assert/strict";
import { renderDensity } from "./renderDensity.ts";

test("phone buffers keep native pixels in both orientations",()=>{
  for(const [w,h] of [[360,740],[390,844],[430,932]]){
    for(const dpr of [2,2.625,3]){
      assert.equal(renderDensity(w,h,dpr),dpr);
      assert.equal(renderDensity(h,w,dpr),dpr);
    }
  }
});

test("supersample low density screens without multiplying large desktop buffers",()=>{
  assert.equal(renderDensity(1440,900,1),1.25);
  assert.equal(renderDensity(3840,2160,1),1);
  const dpr=renderDensity(1920,1080,2);
  assert.ok(dpr>1 && 1920*1080*dpr*dpr<=6*1024*1024+1);
});
