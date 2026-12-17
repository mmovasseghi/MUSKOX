import test from "node:test";
import assert from "node:assert/strict";
import { advanceReveal, cameraPose, landing, subjectOffset } from "./choreography.ts";

test("camera is parked for the full reveal on all six arcs in both directions",()=>{
  for(const portrait of [true,false])for(let i=0;i<6;i++)for(const sign of [1,-1]){
    const end=sign===1?i+1:i;
    let progress=0;
    for(let frame=0;frame<=240;frame++){
      const remaining=Math.max(0,1-frame/120);
      const s=end-sign*remaining;
      const pose=cameraPose(s,portrait,2);
      assert(Object.values(pose).every(Number.isFinite));
      const next=advanceReveal(progress,s,1/60);
      if(remaining>.5)continue;
      if(remaining>landing+.00001)assert.equal(next,0);
      if(next>0){
        assert.equal(pose.z,8);
        assert(Math.abs(pose.x)+Math.abs(pose.y)+Math.abs(pose.roll)<1e-10);
      }
      progress=next;
    }
    assert.equal(progress,1);
  }
});

test("assembly moves monotonically to the resting pose and cannot skip on a stalled frame",()=>{
  for(let chapter=0;chapter<7;chapter++){
    assert(advanceReveal(0,chapter,.9)<.07);
    let value=0;
    for(let frame=0;frame<240;frame++){
      const next=advanceReveal(value,chapter,1/120);
      assert(subjectOffset(0,next)>=subjectOffset(0,value));
      value=next;
    }
    assert.equal(value,1);
    assert.equal(subjectOffset(0,1),0);
  }
});
