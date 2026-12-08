import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("./pdf.js", import.meta.url), "utf8");
const settleSource = source.slice(source.indexOf("  async function settle("), source.indexOf("  /** @param {HTMLCanvasElement}"));

function fixture({ missing = -1, fail, changing = false } = {}) {
  const canvases = [];
  let reads = 0, waits = 0;
  const document = {
    createElement(tag) {
      assert.equal(tag, "canvas");
      const index = canvases.length;
      const canvas = {
        width: 0, height: 0,
        getContext(type, options) {
          assert.equal(type, "2d");
          assert.deepEqual(options, index ? { willReadFrequently: true } : undefined);
          assert.deepEqual(canvases.map(c => [c.width, c.height]), [[1920, 1080], [240, 135]]);
          fail?.("context", index);
          return index === missing ? null : {
            clearRect() {},
            drawImage() { fail?.("draw", index); },
            getImageData() {
              fail?.("read", index, reads);
              reads++;
              return { data: new Uint8ClampedArray([changing ? reads : 1, 0, 0, 255]) };
            },
          };
        },
      };
      canvases.push(canvas);
      return canvas;
    },
  };
  const settle = new Function("document", "setTimeout", `${settleSource}\nreturn settle;`)(document, done => { waits++; done(); });
  return {
    run: () => settle({}, 1920, 1080),
    released() { assert.deepEqual(canvases.map(c => [c.width, c.height]), [[0, 0], [0, 0]]); },
    reads: () => reads,
    waits: () => waits,
  };
}

test("PDF settlement waits for matching frames and releases both canvases", async () => {
  const f = fixture();
  await f.run();
  assert.equal(f.reads(), 3);
  assert.equal(f.waits(), 2);
  f.released();
});

test("PDF settlement remains bounded for a changing picture", async () => {
  const f = fixture({ changing: true });
  await f.run();
  assert.equal(f.reads(), 31);
  assert.equal(f.waits(), 30);
  f.released();
});

test("PDF settlement rejects either unavailable context and releases both canvases", async t => {
  for (const missing of [0, 1]) {
    await t.test(`canvas ${missing}`, async () => {
      const f = fixture({ missing });
      await assert.rejects(f.run(), /no canvas memory left to settle the slide picture/);
      f.released();
    });
  }
});

test("PDF settlement preserves context, draw and readback errors while releasing both canvases", async t => {
  for (const [operation, canvas, frame] of [["context", 0], ["context", 1], ["draw", 0], ["draw", 1], ["read", 1, 0], ["read", 1, 1]]) {
    await t.test(`${operation} on canvas ${canvas}, frame ${frame ?? 0}`, async () => {
      const error = new Error("Injected canvas failure");
      const f = fixture({ fail(op, index, read) {
        if (op === operation && index === canvas && read === frame) throw error;
      } });
      await assert.rejects(f.run(), e => e === error);
      f.released();
    });
  }
});
