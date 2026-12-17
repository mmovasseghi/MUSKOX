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
    assert.equal(model.lines.attributes.position.count % 2, 0);
    assert.ok(model.motes.attributes.position.count > 30000);
    Object.values(model).forEach(g => g.dispose());
  });
}
