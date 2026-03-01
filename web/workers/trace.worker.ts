// Web Worker for WASM tracing
// Loads WASM glue code via fetch + eval to avoid ES module import issues in classic workers

interface TracerConfig {
  color_mode: string;
  hierarchical: string;
  filter_speckle: number;
  color_precision: number;
  layer_difference: number;
  mode: string;
  corner_threshold: number;
  length_threshold: number;
  max_iterations: number;
  splice_threshold: number;
}

type WorkerMessage =
  | { type: "init"; origin: string }
  | { type: "trace"; pixels: ArrayBuffer; width: number; height: number; config: TracerConfig }
  | { type: "cancel" };

type WorkerResponse =
  | { type: "ready" }
  | { type: "progress"; percent: number }
  | { type: "result"; svg: string }
  | { type: "error"; message: string };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let wasmExports: any = null;

function respond(msg: WorkerResponse) {
  postMessage(msg);
}

let appOrigin = "";

async function initWasm(origin: string) {
  try {
    appOrigin = origin;

    // Fetch the wasm-pack JS module as text (must be absolute URL for worker context)
    const jsResponse = await fetch(`${origin}/wasm/tracer.js`);
    const jsText = await jsResponse.text();

    // Convert ES module exports to a self-executing script that assigns to globalThis
    // The wasm-pack output exports: TracerSession, init_panic_hook, trace_image, initSync, default
    const wrappedJs = jsText
      .replace(/^export class /gm, "class ")
      .replace(/^export function /gm, "function ")
      .replace(/^export \{ initSync, __wbg_init as default \};?/m, "")
      // Replace import.meta.url (used as fallback URL for .wasm) with a dummy since we pass the URL explicitly
      .replace(/import\.meta\.url/g, "'__worker_context__'")
      + "\nself.__wasm_exports = { TracerSession, init_panic_hook, trace_image, initSync, default: __wbg_init };";

    // eslint-disable-next-line no-eval
    (0, eval)(wrappedJs);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const exports = (self as any).__wasm_exports;

    // Initialize WASM by fetching the binary
    const wasmUrl = `${origin}/wasm/tracer_bg.wasm`;
    await exports.default(wasmUrl);

    wasmExports = exports;
    respond({ type: "ready" });
  } catch (e) {
    respond({ type: "error", message: `WASM init failed: ${e}` });
  }
}

function trace(pixels: ArrayBuffer, width: number, height: number, configJson: string) {
  if (!wasmExports) {
    respond({ type: "error", message: "WASM not initialized" });
    return;
  }

  try {
    const data = new Uint8Array(pixels);
    const totalPixels = width * height;

    if (totalPixels > 500_000) {
      const session = new wasmExports.TracerSession(data, width, height, configJson);
      let lastProgress = -1;

      const tick = () => {
        const done = session.tick();
        const progress = session.progress();

        if (progress !== lastProgress) {
          lastProgress = progress;
          respond({ type: "progress", percent: progress });
        }

        if (done) {
          const svg = session.result();
          session.free();
          respond({ type: "result", svg });
        } else {
          setTimeout(tick, 0);
        }
      };

      tick();
    } else {
      respond({ type: "progress", percent: 10 });
      const svg = wasmExports.trace_image(data, width, height, configJson);
      respond({ type: "progress", percent: 100 });
      respond({ type: "result", svg });
    }
  } catch (e) {
    respond({ type: "error", message: `Trace failed: ${e}` });
  }
}

addEventListener("message", (e: MessageEvent<WorkerMessage>) => {
  const msg = e.data;
  switch (msg.type) {
    case "init":
      initWasm(msg.origin);
      break;
    case "trace":
      trace(msg.pixels, msg.width, msg.height, JSON.stringify(msg.config));
      break;
    case "cancel":
      break;
  }
});
