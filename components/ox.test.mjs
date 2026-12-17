// Run with Node 24 using node --test components/ox.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { sculpt } from "./ox.ts";

for (const mobile of [false, true]) {
  test(`The ${mobile ? "mobile" : "desktop"} ox has finite geometry and complete line segments`, () => {
    const model = sculpt(mobile);
    for (const geometry of Object.values(model)) {
      for (const attribute of Object.values(geometry.attributes)) {
        assert.ok(attribute.array.every(Number.isFinite));
        assert.equal(attribute.count, geometry.attributes.position.count);
      }
      geometry.computeBoundingSphere();
      assert.ok(geometry.boundingSphere.radius < 5);
    }
    const {body, hairs, motes}=model;
    const {position, detail}=body.attributes;
    assert.equal(hairs.index.count,4*((mobile?850:1150)*12+82*7));
    assert.ok(hairs.index.array.every(i=>i<hairs.attributes.position.count));
    assert.ok(motes.attributes.seed.count >= 3500);
    assert.equal(model.frost.attributes.seed.count, mobile ? 12000 : 24000);
    assert.equal(body.index.count % 3, 0);
    assert.ok(body.index.array.every(i => i < position.count));
    assert.ok(position.count < (mobile ? 42000 : 60000));
    const hornVertices=detail.array.filter((kind,i)=>i%4===2 && kind===1);
    assert.ok(hornVertices.length >= 2*145*53);
    // The quiet projection uses a 900 x 800 pixel depth buffer.
    const tips=[];
    for(let i=0;i<position.count;i++){
      const x=position.getX(i), y=position.getY(i);
      assert.ok(Math.abs(x)*134 < 449 && 376-y*134>1 && 376-y*134<799);
      if(detail.getZ(i)===1 && detail.getX(i)===1 && detail.getY(i)===0) tips.push([x,y]);
    }
    assert.equal(tips.length,2);
    assert.equal(tips[0][0],-tips[1][0]);
    assert.equal(tips[0][1],tips[1][1]);
    assert.ok(tips[0][1]>1.8);
    Object.values(model).forEach(g => g.dispose());
  });
}
