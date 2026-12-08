import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { tmpdir } from "node:os";
import { randomBytes } from "node:crypto";
import { captureSlides, screenshotURL } from "../verify/shoot.mjs";

const runtime = readFileSync(new URL("./runtime.js", import.meta.url), "utf8");
const pdf = readFileSync(new URL("./pdf.js", import.meta.url), "utf8");
const html = `<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1">
<div id="cracktro-loader">Loading</div>
<script>window.errors=[];addEventListener("error",e=>errors.push(e.message));window.settledEvents=[];addEventListener("cracktro:settled",e=>settledEvents.push(e.detail));window.warns=[];const warn=console.warn;console.warn=(...a)=>{warns.push(a.join(" "));warn(...a)};</script>
<script>
const mockWebMcp = new URLSearchParams(location.search).get("webmcp");
if (mockWebMcp) {
  window.webMcpTools = new Map();
  Object.defineProperty(document, "modelContext", {
    value: mockWebMcp === "unavailable" ? undefined : {
      async registerTool(tool) {
        if (mockWebMcp === "reject" && tool.name === "cracktro_get_state") throw new Error("Registration denied");
        webMcpTools.set(tool.name, tool);
      },
    },
  });
}
</script>
<script src="/runtime.js"></script><script>
const {h,aw,evidence}=CracktroDeck;
let step=0,until=0;
const first={
  id:"first",group:"dark",el:h("section",{class:"slide fixture"},
    h("h1",{},"Fixture"),h("div",{class:"dots"},"Deck dots"),
    h("div",{class:"notes"},"Deck notes"),h("div",{class:"progress"},"Deck progress"),
    h("div",{class:"snapshot-patch",style:{position:"absolute",left:"1200px",top:"650px",width:"150px",height:"150px",background:"rgb(0, 0, 255)"}}),
    h("div",{class:"viewport-probe"},"Viewport"),
    aw.svg("0 0 520 150",aw.pill({x:100,y:75,w:160,label:"Helper"})+aw.box({id:"tipBox",x:320,y:75,icon:"pr",tooltip:{title:"Pull request <draft>",text:"Line one\\nLine two"}})+aw.box({id:"evBox",x:450,y:75,icon:"issue",evidence:{kind:"issue",title:"Node evidence",href:"https://github.com/acme/demo/issues/2",first:1,lines:["Node excerpt"]}})),
    evidence({kind:"issue",title:"Fixture evidence",href:"https://github.com/acme/demo/issues/1",first:1,lines:["A bundled excerpt"]})),
  enter(dir){step=dir<0?2:0;until=0;this.el.querySelector(".snapshot-patch").style.background="blue"},onNext(){if(this!==first)throw Error("Lost slide receiver");if(step>=2)return false;step++;this.el.querySelector(".snapshot-patch").style.background=step===1?"red":"lime";until=performance.now()+80;return true},
  onPrev(){if(!step)return false;step--;return true},steps:()=>[step,2],
  remaining:()=>Math.max(0,until-performance.now()),
  still(){step=2;until=0}
};
const code=h("pre",{class:"loop-code"}),example="imports:\\n  - connectors/linear.md\\ntools: [get-issue, list-comments]\\nsafe-outputs: [add-comment]";
const light={
  id:"light",group:"light",el:h("section",{class:"slide"},h("h1",{},"Light"),code),
  enter(){code.textContent=example},tick(){code.textContent="imports:"},still(){code.textContent=example}
};
window.uiSounds=[];
CracktroDeck.create({
  width:1600,height:900,
  sound:{muted:true,played:0,cut(){},techno(){},slide(){},touch(){},step(){},toggle:()=>true,ui(k){this.played++;uiSounds.push(k)}},forceDesktop:new URLSearchParams(location.search).has("force"),
  slides:[first,light,{id:"red",group:"light",red:true,el:h("section",{class:"slide"},"Red"),evidence:{kind:"issue",title:"Slide evidence",href:"https://github.com/acme/demo/issues/4",first:1,lines:["Deprecated placement"]}}],
  themes:{light:{light:true}},tours:{short:{slides:["first","light"]}},
  css:".fixture .dots{position:absolute;width:37px}.fixture .notes{position:absolute}.fixture .progress{height:13px}.viewport-probe{--mobile:0;--portrait:0}@media(max-width:640px){.viewport-probe{--mobile:1}}@media(orientation:portrait){.viewport-probe{--portrait:1}}"
});
</script>`;

// Small CDP test driver reusing the browser protocol already used by perf/, without a browser package.
function launch(workspace) {
  const proc = spawn(process.env.CHROME_PATH, [
    "--headless=new", "--remote-debugging-pipe", "--no-first-run", "--no-default-browser-check",
    "--disable-background-timer-throttling", "--disable-renderer-backgrounding",
    `--user-data-dir=${join(workspace, "profile")}`, `--crash-dumps-dir=${join(workspace, "crashes")}`,
    ...(process.env.CRACKTRO_TEST_CHROME_ARGS || "").split(/\s+/).filter(Boolean), "about:blank",
  ], { stdio: ["ignore", "ignore", "pipe", "pipe", "pipe"], env: { ...process.env, TMPDIR: workspace } });
  let serial = 0, buffer = "", stderr = "", dead = null;
  const pending = new Map(), listeners = new Set();
  proc.stderr.on("data", data => stderr = (stderr + data).slice(-2000));
  proc.stdio[3].on("error", () => {});
  proc.stdio[4].on("data", data => {
    buffer += data;
    let end;
    while ((end = buffer.indexOf("\0")) >= 0) {
      const message = JSON.parse(buffer.slice(0, end));
      buffer = buffer.slice(end + 1);
      if (message.id) {
        const request = pending.get(message.id);
        if (request) {
          pending.delete(message.id);
          clearTimeout(request.timer);
          message.error ? request.reject(new Error(message.error.message)) : request.resolve(message.result);
        }
      } else for (const listener of listeners) listener(message);
    }
  });
  const exited = new Promise(done => proc.once("close", done));
  const fail = error => {
    dead = error;
    for (const request of pending.values()) { clearTimeout(request.timer); request.reject(error); }
    pending.clear();
  };
  proc.on("error", fail);
  proc.on("exit", () => fail(new Error(`Chromium exited: ${stderr}`)));
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    if (dead) return reject(dead);
    const id = ++serial;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout: ${method}; ${stderr}`)); }, 30000);
    pending.set(id, { resolve, reject, timer });
    proc.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + "\0");
  });
  return {
    send, listeners,
    async close() {
      await send("Browser.close").catch(() => {});
      proc.kill();
      await exited;
    },
  };
}

test("runtime Chromium smoke: chrome isolation, steps, settled transitions and forced desktop", {
  skip: !process.env.CHROME_PATH && "Set CHROME_PATH to run the optional real-browser checks",
  timeout: 90000,
}, async t => {
  const workspace = resolve(tmpdir(), `.crb-${randomBytes(4).toString("hex")}`);
  mkdirSync(workspace);
  const server = createServer((req, res) => {
    const script = req.url === "/runtime.js" ? runtime : req.url === "/pdf.js" ? pdf : null;
    res.setHeader("Content-Type", script ? "text/javascript" : "text/html");
    res.end(script || html);
  });
  await new Promise(done => server.listen(0, "127.0.0.1", done));
  const browser = launch(workspace);
  async function page(query, width = 533, height = 861) {
    const { targetId } = await browser.send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await browser.send("Target.attachToTarget", { targetId, flatten: true });
    const send = (method, params) => browser.send(method, params, sessionId);
    await send("Page.enable");
    await send("Runtime.enable");
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
    const loaded = new Promise((done, reject) => {
      const timer = setTimeout(() => { browser.listeners.delete(listener); reject(new Error("Page did not load")); }, 10000);
      const listener = event => {
        if (event.sessionId === sessionId && event.method === "Page.loadEventFired") {
          clearTimeout(timer); browser.listeners.delete(listener); done();
        }
      };
      browser.listeners.add(listener);
    });
    await send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/${query}` });
    await loaded;
    const evaluate = async (fn, arg) => {
      const { result, exceptionDetails } = await send("Runtime.evaluate", {
        expression: `(${fn})(${JSON.stringify(arg) ?? ""})`, awaitPromise: true, returnByValue: true,
      });
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text);
      return result.value;
    };
    await evaluate(() => {
      if (!window.CracktroDeck?.deck()) throw new Error(`Runtime did not start: ${window.errors.join("; ")}`);
      return window.CracktroDeck.deck().whenSettled();
    });
    return {
      evaluate, send,
      async screenshot({ path }) {
        const { data } = await send("Page.captureScreenshot", { format: "png" });
        writeFileSync(path, Buffer.from(data, "base64"));
      },
    };
  }
  try {
    await t.test("WebMCP drives deck playback and presentation controls", async () => {
      const p = await page("?webmcp=mock&motion=off");
      const call = (name, input = {}) => p.evaluate(async ({ name, input }) => {
        const tool = webMcpTools.get("cracktro_" + name);
        return await tool.execute(input, { signal: new AbortController().signal });
      }, { name, input });
      const { slides, tours } = await call("list_slides");
      assert.deepEqual(slides.filter(s => !s.header).map(s => s.id), ["first", "light", "red"]);
      assert.deepEqual(tours.map(tour => [tour.name, tour.slideIds]), [["short", ["first", "light"]]]);
      assert.deepEqual(await p.evaluate(() => [...webMcpTools.values()].filter(t => t.annotations.readOnlyHint).map(t => t.name)),
        ["cracktro_list_slides", "cracktro_get_state", "cracktro_snap_slide"]);
      const initial = await call("get_state");
      assert.equal(initial.mode, "stage");
      assert.equal(initial.captions, false);

      const { step, concurrent } = await p.evaluate(async () => {
        const navigate = webMcpTools.get("cracktro_navigate").execute;
        const first = navigate({ action: "step_forward" });
        const concurrent = await navigate({ action: "next" }).catch(e => e.message);
        return { step: await first, concurrent };
      });
      assert.match(concurrent, /Wait for the current Cracktro transition/);
      assert.equal(step.id, "first");
      assert.equal(step.stepConsumed, true);
      assert.deepEqual(step.steps, [1, 2]);
      const { content } = await call("snap_slide");
      const image = content.find(block => block.type === "image");
      assert.equal(image.mimeType, "image/png");
      assert.equal(Buffer.from(image.data, "base64").subarray(1, 4).toString(), "PNG");
      assert.deepEqual((await call("get_state")).steps, [1, 2]);
      const back = await call("navigate", { action: "step_backward" });
      assert.deepEqual(back.steps, [0, 2]);
      const next = await call("navigate", { action: "next" });
      assert.notEqual(next.id, initial.id);
      assert.equal(next.settled, true);
      assert.equal((await call("navigate", { action: "previous" })).id, "first");
      await assert.rejects(call("navigate", { action: "jump", slideId: "not-a-slide" }), /Unknown Cracktro slide ID/);
      await assert.rejects(call("navigate", { action: "next", slideId: "first" }), /Only jump/);
      await assert.rejects(call("set_tour", { name: "not-a-tour" }), /unknown or empty tour/);
      assert.equal((await call("get_state")).id, "first");

      const toured = await call("set_tour", { name: "short" });
      assert.equal(toured.id, "first");
      assert.equal(toured.tour, "short");
      assert.deepEqual((await call("list_slides")).slides.filter(s => s.inView).map(s => s.id), ["first", "light"]);
      const detour = await call("navigate", { action: "jump", slideId: "red" });
      assert.equal(detour.id, "red");
      assert.equal(detour.tour, null);
      await call("set_tour", { name: "short" });
      assert.equal((await call("set_tour", { name: null })).tour, null);

      assert.equal((await call("set_mode", { mode: "reading" })).mode, "reading");
      assert.deepEqual(await p.evaluate(() => ({
        saved: localStorage.getItem("cracktro-display-mode"),
        query: new URL(location.href).searchParams.get("view"),
        reader: !document.querySelector(".cracktro-reader").hidden,
      })), { saved: null, query: null, reader: true });
      await assert.rejects(call("navigate", { action: "step_forward" }), /only available in stage mode/);
      await assert.rejects(call("set_captions", { enabled: true }), /Switch to stage mode/);
      await assert.rejects(call("snap_slide"), /Switch to stage mode/);
      await call("set_tour", { name: "short" });
      assert.equal((await call("navigate", { action: "next" })).id, "light");
      assert.equal((await call("navigate", { action: "next" })).id, "light", "the end of a tour does not wrap");
      assert.equal((await call("set_mode", { mode: "stage" })).mode, "stage");
      const enabled = await call("set_captions", { enabled: true });
      assert.equal(enabled.captions, true);
      assert.equal(enabled.kiosk, true);
      assert.equal((await call("set_captions", { enabled: false })).captions, false);
      await p.evaluate(() => CracktroDeck.deck().kiosk(false));
      await p.evaluate(() => {
        const dialog = document.createElement("dialog");
        document.body.append(dialog);
        dialog.showModal();
      });
      await assert.rejects(call("navigate", { action: "previous" }), /Close the open Cracktro dialog/);
      assert.equal((await call("get_state")).id, "light");
    });
    await t.test("WebMCP is optional and not registered in special windows", async () => {
      for (const flags of ["webmcp=mock&embed=1", "webmcp=mock&presenter=peer", "webmcp=unavailable"]) {
        const p = await page(`?motion=off&${flags}`);
        assert.equal(await p.evaluate(() => webMcpTools.size), 0);
        assert.deepEqual(await p.evaluate(() => window.errors), []);
      }
      const p = await page("?webmcp=reject&motion=off");
      assert.ok(await p.evaluate(() => warns.some(w => w.includes('could not register WebMCP tool "cracktro_get_state"'))));
      assert.ok(await p.evaluate(() => webMcpTools.has("cracktro_navigate")));
      await p.evaluate(() => CracktroDeck.deck().next());
      assert.notEqual(await p.evaluate(() => CracktroDeck.deck().whenSettled().then(s => s.id)), "first");
    });
    const native = await page("");
    const nativeWebMcp = await native.evaluate(() => typeof document.modelContext?.getTools === "function");
    await t.test("native Chrome WebMCP discovers and executes deck tools", {
      skip: !nativeWebMcp && "Enable Chrome WebMCP (--enable-features=WebMCP) to test the native API",
    }, async () => {
      const result = await native.evaluate(async () => {
        const context = document.modelContext;
        const tools = await context.getTools();
        const call = async (name, input) => {
          const result = await context.executeTool(tools.find(t => t.name === "cracktro_" + name), input);
          return typeof result === "string" ? JSON.parse(result) : result;
        };
        const state = await call("get_state", {});
        const step = await call("navigate", { action: "step_forward" });
        const snapshot = await call("snap_slide", {});
        const image = snapshot.content.find(block => block.type === "image");
        const png = new Image();
        png.src = `data:${image.mimeType};base64,${image.data}`;
        await png.decode();
        const pixels = Object.assign(document.createElement("canvas"), { width: png.width, height: png.height }).getContext("2d");
        pixels.drawImage(png, 0, 0);
        const captured = {
          type: image.mimeType,
          size: [png.width, png.height],
          color: [...pixels.getImageData(1000, 550, 1, 1).data],
          state: await call("get_state", {}),
        };
        const tour = await call("set_tour", { name: null });
        const jump = await call("navigate", { action: "jump", slideId: "red" });
        return { names: tools.map(t => t.name).filter(n => n.startsWith("cracktro_")), state, step, captured, tour, jump };
      });
      assert.equal(result.names.length, 7);
      assert.equal(result.state.id, "first");
      assert.equal(result.step.stepConsumed, true);
      assert.equal(result.step.settled, true);
      assert.deepEqual(result.captured, { type: "image/png", size: [1280, 720], color: [255, 0, 0, 255], state: {
        ...result.state, steps: [1, 2], revision: result.step.revision,
      } });
      assert.equal(result.tour.tour, null);
      assert.equal(result.jump.id, "red");
      assert.equal(result.jump.settled, true);
    });
    await t.test("public h renders deeply nested children as DOM nodes", async () => {
      const p = await page("?motion=0");
      const result = await p.evaluate(() => {
        const { h } = window.CracktroDeck;
        const grid = h("div", {}, [[h("div", {}, "name"), [h("div", {}, "value"), null, [0]]]]);
        return { text: grid.textContent, children: [...grid.children].map(el => el.textContent) };
      });
      assert.deepEqual(result, { text: "namevalue0", children: ["name", "value"] });
    });
    await t.test("narrow default keeps mobile media behavior and authored helper classes", async () => {
      const p = await page("?motion=0");
      const result = await p.evaluate(() => {
        const style = selector => getComputedStyle(document.querySelector(selector));
        return {
          mobile: style(".viewport-probe").getPropertyValue("--mobile").trim(),
          portrait: style(".viewport-probe").getPropertyValue("--portrait").trim(),
          dotsPosition: style(".fixture .dots").position, dotsWidth: style(".fixture .dots").width,
          runtimeDots: style(".cr-dots").position, progress: style(".fixture .progress").height,
          notes: !!document.querySelector(".cr-notes"), timerArc: !!document.querySelector(".cr-tmr-arc"),
          evidence: style(".fixture .cr-evb").display, helper: style(".fm-pill rect").stroke,
          stage: style(".stage").width, errors: window.errors, events: window.settledEvents.length,
        };
      });
      assert.deepEqual(result.errors, []);
      assert.equal(result.mobile, "1");
      assert.equal(result.portrait, "1");
      assert.equal(result.dotsPosition, "absolute");
      assert.equal(result.dotsWidth, "37px");
      assert.equal(result.runtimeDots, "fixed");
      assert.equal(result.progress, "13px");
      assert.ok(result.notes && result.timerArc && result.events);
      assert.equal(result.evidence, "inline-grid");
      assert.equal(result.helper, "rgb(171, 125, 248)");
      assert.equal(result.stage, "1600px");
      const steps = await p.evaluate(async () => {
        const deck = CracktroDeck.deck();
        const initial = deck.state();
        const start = performance.now();
        const consumed = deck.step();
        const invalidated = deck.state().settled;
        const next = await deck.whenSettled();
        return { initial, consumed, invalidated, next, elapsed: performance.now() - start };
      });
      assert.equal(steps.consumed, true);
      assert.equal(steps.invalidated, false);
      assert.deepEqual(steps.initial.steps, [0, 2]);
      assert.deepEqual(steps.next.steps, [1, 2]);
      assert.equal(steps.next.index, 0);
      assert.ok(steps.elapsed >= 75, `timed remaining() completed too early: ${steps.elapsed}ms`);
    });
    await t.test("query and config force desktop CSS in narrow desktop panes without changing design size", async () => {
      for (const query of ["?motion=0&viewport=1920x1080", "?motion=0&force=1"]) {
        const p = await page(query);
        const result = await p.evaluate(async () => {
          const extra = document.createElement("style");
          extra.textContent = "@media(max-width:640px){.viewport-probe{--mobile:9}}";
          document.head.append(extra);
          await new Promise(requestAnimationFrame);
          const style = getComputedStyle(document.querySelector(".viewport-probe"));
          return {
            mobile: style.getPropertyValue("--mobile").trim(), portrait: style.getPropertyValue("--portrait").trim(),
            width: getComputedStyle(document.querySelector(".stage")).width,
            scaledWidth: document.querySelector(".stage").getBoundingClientRect().width, innerWidth,
          };
        });
        assert.equal(result.mobile, "0");
        assert.equal(result.portrait, "0");
        assert.equal(result.width, "1600px");
        assert.ok(Math.abs(result.scaledWidth - result.innerWidth) < 1);
      }
    });
    await t.test("the pointing dock is arrow, box and zoom side by side, and Ctrl+4 is left to the browser", async () => {
      const p = await page("?motion=0", 1280, 720);
      const result = await p.evaluate(() => {
        const ctrl = (key, code) => !document.dispatchEvent(new KeyboardEvent("keydown", { key, code, ctrlKey: true, bubbles: true, cancelable: true }));
        const tools = [...document.querySelectorAll(".cr-drb:not(.cl)")].map(b => [b.getAttribute("aria-label"), Math.round(b.getBoundingClientRect().left)]);
        const zoomed = ctrl("1", "Digit1");
        ctrl("1", "Digit1");
        return { tools, zoomed, ctrl4: ctrl("4", "Digit4"), spot: !!document.querySelector(".cr-spot, .spotting") };
      });
      assert.deepEqual(result.tools.map(([label]) => label), ["Draw arrows", "Draw boxes", "Zoom"]);
      assert.deepEqual(result.tools.slice(1).map(([, x], i) => result.tools[i][1] - x), [40, 40]);
      assert.equal(result.zoomed, true);
      assert.equal(result.ctrl4, false);
      assert.equal(result.spot, false);
    });
    await t.test("settlement waits through staged light/dark navigation and emits the final id", async () => {
      const p = await page("?motion=1", 1280, 720);
      const result = await p.evaluate(async () => {
        const deck = CracktroDeck.deck(), start = performance.now();
        deck.go(1);
        const immediate = deck.state();
        const settled = await deck.whenSettled();
        return { immediate, settled, elapsed: performance.now() - start, event: window.settledEvents.at(-1), errors: window.errors };
      });
      assert.equal(result.immediate.settled, false);
      assert.equal(result.settled.id, "light");
      assert.equal(result.event.id, "light");
      assert.ok(result.elapsed >= 2200, `${result.elapsed}ms did not cover fade/background/entry`);
      assert.deepEqual(result.errors, []);
    });
    await t.test("screenshot walker produces every real step at 1280x720", async () => {
      const p = await page("?motion=0", 1280, 720);
      const slides = await p.evaluate(() => CracktroDeck.deck().list());
      assert.equal(await captureSlides(p, slides, { outDir: workspace, log() {} }), 5);
      const png = readFileSync(join(workspace, "001-first-step-02.png"));
      assert.equal(png.readUInt32BE(16), 1280);
      assert.equal(png.readUInt32BE(20), 720);
      await p.evaluate(async () => { const d = CracktroDeck.deck(); d.go(2); await d.whenSettled(); });
      assert.equal(await captureSlides(p, [slides[2], slides[0]], { outDir: workspace, log() {} }), 4,
        "reverse id order still replays the forward initial state and both steps");
    });
    await t.test("PDF picker exports only selected slides in deck order with populated still frames", async () => {
      const p = await page("?motion=1", 1280, 720);
      await browser.send("Browser.setDownloadBehavior", { behavior: "allowAndName", downloadPath: workspace, eventsEnabled: true });
      const downloaded = new Promise((done, reject) => {
        const timer = setTimeout(() => { browser.listeners.delete(listener); reject(new Error("PDF did not download")); }, 20000);
        const listener = event => {
          if (event.method === "Browser.downloadProgress" && event.params.state === "completed") {
            clearTimeout(timer); browser.listeners.delete(listener); done(join(workspace, event.params.guid));
          }
        };
        browser.listeners.add(listener);
      });
      const [path] = await Promise.all([downloaded, p.evaluate(async () => {
        await new Promise((done, reject) => {
          const script = document.createElement("script");
          script.src = "/pdf.js"; script.onload = done; script.onerror = reject;
          document.head.append(script);
        });
        window.pdfFrames = [];
        const picture = CracktroPdf.picture;
        CracktroPdf.picture = async (el, options) => {
          if (el.classList.contains("slide")) {
            const image = await picture(el, options);
            const markup = decodeURIComponent(image.src.split(",")[1]);
            window.pdfFrames.push({
              title: el.querySelector("h1")?.textContent,
              steps: CracktroDeck.deck().state().steps,
              code: el.querySelector(".loop-code")?.textContent,
              picturedCode: markup.includes("safe-outputs: [add-comment]"),
              picturedSvg: markup.includes("fm-pill"),
            });
            return image;
          }
          return picture(el, options);
        };
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "s", bubbles: true }));
        const dialog = document.querySelector("dialog.cr-shr");
        dialog.querySelector('input[value="pdf"]').click();
        const pick = dialog.querySelector("#shr-pick");
        pick.querySelector("summary").click();
        [...pick.querySelectorAll("button")].find(b => b.textContent === "None").click();
        for (const title of ["Light", "Fixture"]) {
          [...pick.querySelectorAll("label")].find(l => l.textContent === title).querySelector("input").click();
        }
        [...dialog.querySelectorAll("button")].find(b => b.textContent === "Download PDF").click();
      })]);
      const file = readFileSync(path, "latin1");
      assert.match(file, /\/Type \/Pages \/Kids \[[^\]]+\] \/Count 2\b/);
      assert.equal(file.match(/\/MediaBox \[0 0 960 540\]/g)?.length, 2);
      const result = await p.evaluate(() => ({
        frames: window.pdfFrames, errors: window.errors, id: CracktroDeck.deck().state().id,
        status: document.querySelector(".cr-shr-pdf-s").textContent,
      }));
      assert.deepEqual(result.errors, []);
      assert.deepEqual(result.frames.map(f => f.title), ["Fixture", "Light"]);
      assert.deepEqual(result.frames[0].steps, [2, 2]);
      assert.equal(result.frames[0].picturedSvg, true);
      assert.equal(result.frames[1].code, "imports:\n  - connectors/linear.md\ntools: [get-issue, list-comments]\nsafe-outputs: [add-comment]");
      assert.equal(result.frames[1].picturedCode, true);
      assert.match(result.status, /\(2 pages,/);
      assert.equal(result.id, "first", "export restores the original slide");
    });
    await t.test("PDF export reports a missing settling context and releases all export canvases", async () => {
      const p = await page("?motion=0", 1280, 720);
      const result = await p.evaluate(async () => {
        await new Promise((done, reject) => {
          const script = document.createElement("script");
          script.src = "/pdf.js"; script.onload = done; script.onerror = reject;
          document.head.append(script);
        });
        const raster = document.createElement("canvas");
        raster.width = raster.height = 10;
        raster.getContext("2d").fillRect(0, 0, 10, 10);
        document.querySelector(".fixture").append(raster);
        const canvases = [], create = document.createElement, context = HTMLCanvasElement.prototype.getContext;
        document.createElement = function(tag, ...args) {
          const el = create.call(this, tag, ...args);
          if (tag === "canvas") canvases.push(el);
          return el;
        };
        HTMLCanvasElement.prototype.getContext = function(type, options) {
          return options?.willReadFrequently ? null : context.call(this, type, options);
        };
        let built = false;
        CracktroPdf.build = () => { built = true; throw new Error("Must not build an incomplete PDF"); };
        try {
          document.dispatchEvent(new KeyboardEvent("keydown", { key: "s", bubbles: true }));
          const dialog = document.querySelector("dialog.cr-shr");
          dialog.querySelector('input[value="pdf"]').click();
          const buttons = [...dialog.querySelectorAll("button")], status = dialog.querySelector(".cr-shr-pdf-s");
          buttons.find(b => b.textContent === "Current").click();
          const failed = new Promise(done => {
            const observer = new MutationObserver(() => {
              if (status.classList.contains("err")) { observer.disconnect(); done(); }
            });
            observer.observe(status, { attributes: true, childList: true });
          });
          const download = buttons.find(b => b.textContent === "Download PDF");
          download.click();
          await failed;
          return {
            status: status.textContent, built, enabled: !download.disabled,
            dimensions: canvases.map(c => [c.width, c.height]), id: CracktroDeck.deck().state().id,
          };
        } finally {
          document.createElement = create;
          HTMLCanvasElement.prototype.getContext = context;
        }
      });
      assert.match(result.status, /PDF export failed: Fixture: this browser has no canvas memory left to settle the slide picture/);
      assert.equal(result.built, false);
      assert.equal(result.enabled, true);
      assert.equal(result.id, "first");
      assert.deepEqual(result.dimensions, [[0, 0], [0, 0], [0, 0]], "page and both settlement canvases are released");
    });
    await t.test("leaving zoom erases the arrows and boxes drawn on the slide", async () => {
      const p = await page("?motion=0", 1280, 720);
      const result = await p.evaluate(async () => {
        const stage = document.querySelector(".stage"), r = stage.getBoundingClientRect();
        const key = code => document.body.dispatchEvent(new KeyboardEvent("keydown", { key: code.slice(-1), code, ctrlKey: true, bubbles: true }));
        const drag = (x0, y0, x1, y1) => {
          const at = (type, x, y) => stage.dispatchEvent(new PointerEvent(type, { pointerId: 7, button: 0, ctrlKey: true, clientX: r.left + x, clientY: r.top + y, bubbles: true, cancelable: true }));
          at("pointerdown", x0, y0);
          at("pointermove", x1, y1);
          at("pointerup", x1, y1);
        };
        const shapes = () => document.querySelectorAll(".cr-ink g").length;
        drag(40, 40, 200, 160);
        const before = shapes();
        key("Digit1");
        const zooming = document.body.classList.contains("zooming");
        drag(300, 200, 420, 300);
        const zoomed = shapes();
        key("Digit1");
        return { before, zooming, zoomed, after: shapes(), stillZooming: document.body.classList.contains("zooming") };
      });
      assert.deepEqual(result, { before: 1, zooming: true, zoomed: 2, after: 0, stillZooming: false });
    });
    await t.test("tour return remains visible and explicit restart un-parks its slide", async () => {
      const p = await page("?motion=0");
      const result = await p.evaluate(async () => {
        const deck = CracktroDeck.deck();
        deck.tour("short");
        await deck.whenSettled();
        deck.go(2);
        await deck.whenSettled();
        const returnVisible = getComputedStyle(document.querySelector(".cr-tourp")).display !== "none";
        const parkedReturn = document.body.classList.contains("tour-ret");
        deck.go(0, { restart: true });
        await deck.whenSettled();
        return { returnVisible, parkedReturn, stillParked: document.body.classList.contains("tour-ret"), consumed: deck.step() };
      });
      assert.equal(result.returnVisible, true);
      assert.equal(result.parkedReturn, true);
      assert.equal(result.stillParked, false);
      assert.equal(result.consumed, true);
    });
    await t.test("flow node tooltip opens the evidence panel, which slides up over a fading backdrop and back down on close", async () => {
      const p = await page("?motion=1", 1280, 720);
      const result = await p.evaluate(async () => {
        const deck = CracktroDeck.deck(), node = document.getElementById("tipBox"), evd = document.querySelector("dialog.cr-evd");
        const at = () => { const { index, id, steps } = deck.state(); return { index, id, steps }; };
        const key = (el, k, type = "keydown") => el.dispatchEvent(new KeyboardEvent(type, { key: k, bubbles: true, cancelable: true }));
        const wait = ms => new Promise(r => setTimeout(r, ms));
        const anims = () => document.getAnimations().filter(a => a.effect?.target === evd).map(a => `${a.effect.pseudoElement || "panel"}:${a.animationName}`).sort();
        let bad = "";
        try { CracktroDeck.aw.box({ x: 0, y: 0, icon: "pr", tooltip: { title: " ", text: "x" } }); } catch (e) { bad = e.message; }
        const markup = { cls: node.getAttribute("class"), role: node.getAttribute("role"), tab: node.getAttribute("tabindex"), label: node.getAttribute("aria-label"),
          popup: node.getAttribute("aria-haspopup"), expanded: node.hasAttribute("aria-expanded"), plain: CracktroDeck.aw.box({ x: 0, y: 0, icon: "pr" }).includes("data-aw-tooltip") };
        const before = at();
        uiSounds.length = 0;
        node.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        const clicked = { open: evd.open, tip: evd.classList.contains("cr-evd-tip"), kicker: !!evd.querySelector(".cr-evd-k"), inBar: !!evd.querySelector(".cr-evd-bar > #evd-t"),
          title: evd.querySelector("#evd-t").textContent, text: evd.querySelector("#evd-d").textContent, described: evd.getAttribute("aria-describedby"),
          excerpt: !!evd.querySelector(".cr-evd-code"), lit: node.classList.contains("awi-on"), hold: document.body.classList.contains("evd-hold"),
          state: at(), anims: anims(), popover: !!document.querySelector(".cr-awd-pop") };
        const glyph = evd.querySelector("#evd-t > svg.cr-evd-node");
        const head = { glyph: !!glyph, hidden: glyph?.getAttribute("aria-hidden"), box: glyph?.getAttribute("viewBox"), text: evd.querySelector("#evd-t > span")?.textContent,
          bare: !glyph?.querySelector("[id], [data-aw-tooltip], [tabindex], .fm-halo, .fm-tooltip") };
        evd.querySelector(".cr-fz-x").click();
        const closing = { open: evd.open, out: evd.classList.contains("cr-evd-out"), anims: anims() };
        await wait(500);
        const closed = { open: evd.open, focus: document.activeElement === node, lit: node.classList.contains("awi-on"), hold: document.body.classList.contains("evd-hold"), state: at() };
        key(node, "Enter");
        const entered = { open: evd.open, state: at() };
        evd.dispatchEvent(new Event("cancel", { cancelable: true }));
        await wait(500);
        const escaped = { open: evd.open, focus: document.activeElement === node };
        key(node, " ");
        const spaceDown = evd.open;
        key(node, " ", "keyup");
        const spaceUp = { open: evd.open, state: at() };
        evd.close();
        await wait(50);
        // a node whose label is the title: the copy alone heads the panel, named by the title
        node.closest("svg").insertAdjacentHTML("beforeend", CracktroDeck.aw.person({ id: "tipPerson", x: 60, y: 75, w: 160, tooltip: { title: "developer", text: "Writes the workflow" } }));
        document.getElementById("tipPerson").dispatchEvent(new MouseEvent("click", { bubbles: true }));
        const own = evd.querySelector("#evd-t");
        const labelled = { kids: [...own.children].map(c => c.tagName.toLowerCase()), role: own.firstElementChild?.getAttribute("role"), name: own.firstElementChild?.getAttribute("aria-label") };
        evd.close();
        await wait(50);
        return { bad, markup, before, clicked, head, closing, closed, entered, escaped, spaceDown, spaceUp, labelled, sounds: [...uiSounds], errors: window.errors };
      });
      assert.deepEqual(result.errors, []);
      assert.match(result.bad, /tooltip needs a non-empty title and text/);
      assert.match(result.markup.cls, /\bfm-out fm-tooltip\b/);
      assert.deepEqual({ ...result.markup, cls: undefined }, { cls: undefined, role: "button", tab: "0", label: "About Pull request <draft>", popup: "dialog", expanded: false, plain: false });
      assert.deepEqual(result.clicked, { open: true, tip: true, kicker: false, inBar: true, title: "Pull request <draft>", text: "Line one\nLine two", described: "evd-d",
        excerpt: false, lit: true, hold: true, state: result.before, anims: ["::backdrop:evd-fade", "panel:evd-up"], popover: false });
      assert.deepEqual(result.head, { glyph: true, hidden: "true", box: "272 29 96 92", text: "Pull request <draft>", bare: true }, "the panel is headed by a copy of the node, fitted without its halo, then the title");
      assert.deepEqual(result.labelled, { kids: ["svg"], role: "img", name: "developer" }, "a node labelled with the title heads the panel alone");
      assert.deepEqual(result.closing, { open: true, out: true, anims: ["::backdrop:evd-fade", "panel:evd-down"] }, "Close slides the panel down and fades the backdrop before closing");
      assert.deepEqual(result.closed, { open: false, focus: true, lit: false, hold: false, state: result.before });
      assert.deepEqual(result.entered, { open: true, state: result.before }, "Enter on the node opens it instead of stepping the slide");
      assert.deepEqual(result.escaped, { open: false, focus: true }, "Esc slides it down and returns focus to the node");
      assert.equal(result.spaceDown, false, "Space opens on keyup, like a native button");
      assert.deepEqual(result.spaceUp, { open: true, state: result.before });
      assert.deepEqual(result.sounds, ["on", "off", "on", "off", "on", "off", "on", "off"]);
    });
    await t.test("flow node evidence opens the Show evidence panel from the node, and interactive nodes get a halo", async () => {
      const p = await page("?motion=0", 1280, 720);
      const result = await p.evaluate(async () => {
        const node = document.getElementById("evBox"), tip = document.getElementById("tipBox"), evd = document.querySelector("dialog.cr-evd");
        const ev = { kind: "issue", title: "E", href: "https://github.com/acme/demo/issues/3", first: 1, lines: ["x"] };
        const fails = [{ tooltip: { title: "T", text: "x" }, evidence: ev }, { evidence: { ...ev, href: "https://example.com/x" } }].map(o => {
          try { CracktroDeck.aw.box({ x: 0, y: 0, icon: "pr", ...o }); } catch (e) { return e.message; }
          return "";
        });
        const halo = n => n.firstElementChild?.classList.contains("fm-halo") ? getComputedStyle(n.firstElementChild).opacity : null;
        const markup = { cls: node.getAttribute("class"), label: node.getAttribute("aria-label"), expanded: node.hasAttribute("aria-expanded"),
          halos: [halo(node), halo(tip)], plain: CracktroDeck.aw.box({ x: 0, y: 0, icon: "pr" }).includes("fm-halo") };
        uiSounds.length = 0;
        node.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        await new Promise(r => setTimeout(r, 300));
        const clicked = { open: evd.open, title: evd.querySelector("#evd-t")?.textContent, lit: node.classList.contains("awi-on"), halo: halo(node),
          popover: !!document.querySelector(".cr-awd-pop.on") };
        evd.close();
        await new Promise(r => setTimeout(r, 50)); // the dialog's close event fires on a later task
        const closed = { focus: document.activeElement === node, lit: node.classList.contains("awi-on") };
        node.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
        const entered = evd.open;
        evd.close();
        await new Promise(r => setTimeout(r, 50));
        return { fails, markup, clicked, closed, entered, sounds: [...uiSounds], errors: window.errors,
          deprecated: { warns: warns.filter(w => /deprecated/.test(w)), slots: document.querySelectorAll(".cr-evb-slot").length } };
      });
      assert.deepEqual(result.errors, []);
      assert.equal(result.deprecated.slots, 1, "a deprecated slide evidence field still renders its button");
      assert.equal(result.deprecated.warns.length, 1);
      assert.match(result.deprecated.warns[0], /^CracktroDeck: the slide `evidence` field is deprecated \(#red\); pass `evidence` to the aw\.agent, person or aw\.box node/);
      assert.match(result.fails[0], /tooltip or evidence, not both/);
      assert.match(result.fails[1], /^CracktroDeck\.aw: evidence: href must link the generated issue itself/);
      assert.match(result.markup.cls, /\bfm-out fm-tooltip fm-evidence\b/);
      assert.equal(result.markup.label, "Show evidence: Node evidence");
      assert.equal(result.markup.expanded, false);
      assert.deepEqual(result.markup.halos, ["0", "0"], "both interactive nodes draw a hidden halo first");
      assert.equal(result.markup.plain, false, "a plain node has no halo");
      assert.deepEqual(result.clicked, { open: true, title: "Node evidence", lit: true, halo: "1", popover: false });
      assert.deepEqual(result.closed, { focus: true, lit: false });
      assert.equal(result.entered, true, "Enter on an evidence node opens the panel");
      assert.deepEqual(result.sounds, ["on", "off", "on", "off"]);
    });
    await t.test("screenshot URL normalization avoids the kiosk lobby and special window modes", async () => {
      const clean = new URL(screenshotURL("http://fixture.test/?kiosk=1&voice=1&presenter=peer#light&embed=1&kiosk=1&motion=1"));
      const p = await page(clean.search + clean.hash);
      assert.deepEqual(await p.evaluate(() => ({
        lobby: document.body.classList.contains("lobby"),
        embed: CracktroDeck.embed, presenter: CracktroDeck.presenter,
      })), { lobby: false, embed: false, presenter: false });
    });
  } finally {
    await browser.close();
    await new Promise(done => server.close(done));
    rmSync(workspace, { recursive: true, force: true });
  }
});
