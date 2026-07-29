import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the RE:PAINT marketplace", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>RE:PAINT/);
  assert.match(html, /내 피규어의 새로운 모습/);
  assert.match(html, /취향에 맞는 작업을 찾아보세요/);
  assert.match(html, /요즘 인기 있는 리페인터/);
  assert.match(html, /진행 중인 의뢰/);
  assert.doesNotMatch(html, /codex-preview|Building your site/);
});

test("wires visible controls to the mock server API", async () => {
  const [page, api] = await Promise.all([
    readFile(new URL("../app/repaint-app-v2.tsx", import.meta.url), "utf8"),
    readFile(new URL("../lib/repaint-api.ts", import.meta.url), "utf8"),
  ]);

  assert.match(page, /repaintApi\.getWorkspace\(\)/);
  assert.match(page, /repaintApi\.toggleSavedReference/);
  assert.match(page, /repaintApi\.createReference/);
  assert.match(page, /repaintApi\.createBoard/);
  assert.match(page, /repaintApi\.updateProfile/);
  assert.match(page, /repaintApi\.createRequest/);
  assert.match(page, /function RequestsPage/);
  assert.match(page, /initialPreset/);

  assert.match(api, /repaint-mock-server-v1/);
  assert.match(api, /window\.localStorage/);
  assert.match(api, /async createRequest/);
});
