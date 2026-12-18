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

test("no listing names a retired or docs MCP as a remote", () => {
  const bad = /https:\/\/(api|docs)\.mnemom\.ai\/mcp(?![A-Za-z0-9_-])/;
  for (const f of jsonFiles()) {
    const j = load(f);
    const urls = [...urlsIn(j.remotes ?? [])];
    assert.deepEqual(urls.filter((u) => bad.test(u)), [], rel(f));
    assert.equal(JSON.stringify(j).match(bad), null, `${rel(f)} names a retired/docs MCP URL`);
  }
});

test("main server.json has no remote and is marked retired", () => {
  const j = load(jsonFiles().find((p) => rel(p) === "server.json"));
  assert.equal(j.remotes, undefined);
  assert.equal(j._meta["io.modelcontextprotocol.registry/publisher-provided"].status, "retired");
});
