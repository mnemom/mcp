import test from "node:test";
import assert from "node:assert/strict";
import { jsonFiles, load, rel, urlsIn, RETIRED } from "./check-listings.mjs";

for (const f of jsonFiles()) {
  test(`${rel(f)} is valid JSON`, () => {
    assert.doesNotThrow(() => load(f));
  });
  test(`${rel(f)} does not name the retired control-plane MCP as a connect URL`, () => {
    const bad = urlsIn(load(f)).filter((u) => RETIRED.test(u));
    assert.deepEqual(bad, []);
  });
}

test("server manifests keep the fields the registry schema requires", () => {
  for (const f of jsonFiles().filter((p) => p.endsWith("server.json"))) {
    const j = load(f);
    for (const k of ["$schema", "name", "description", "version"])
      assert.ok(j[k], `${rel(f)} missing ${k}`);
  }
});
