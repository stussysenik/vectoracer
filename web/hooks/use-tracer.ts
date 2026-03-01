"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { TracerConfig, TracerState, WorkerResponse } from "@/types/tracer";

interface UseTracerReturn {
  state: TracerState;
  progress: number;
  svg: string | null;
  error: string | null;
  trace: (imageData: ImageData, config: TracerConfig) => void;
  cancel: () => void;
}

export function useTracer(): UseTracerReturn {
  const workerRef = useRef<Worker | null>(null);
  const [state, setState] = useState<TracerState>("idle");
  const [progress, setProgress] = useState(0);
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const spawnWorker = useCallback(() => {
    const worker = new Worker(new URL("../workers/trace.worker.ts", import.meta.url));

    worker.onmessage = (e: MessageEvent<WorkerResponse>) => {
      const msg = e.data;
      switch (msg.type) {
        case "ready":
          setState("ready");
          break;
        case "progress":
          setProgress(msg.percent);
          break;
        case "result":
          setSvg(msg.svg);
          setProgress(100);
          setState("ready");
          break;
        case "error":
          setError(msg.message);
          setState("ready");
          break;
      }
    };

    worker.onerror = (e) => {
      setError(e.message);
      setState("ready");
    };

    worker.postMessage({ type: "init", origin: window.location.origin });
    workerRef.current = worker;
    setState("loading");
  }, []);

  useEffect(() => {
    spawnWorker();
    return () => {
      workerRef.current?.terminate();
    };
  }, [spawnWorker]);

  const trace = useCallback(
    (imageData: ImageData, config: TracerConfig) => {
      if (!workerRef.current) return;

      // Cancel any in-progress trace by terminating and respawning
      if (state === "tracing") {
        workerRef.current.terminate();
        spawnWorker();
        // Wait for ready, then trace
        const waitForReady = () => {
          const w = workerRef.current;
          if (!w) return;
          const origHandler = w.onmessage;
          w.onmessage = (e: MessageEvent<WorkerResponse>) => {
            if (e.data.type === "ready") {
              w.onmessage = origHandler;
              setState("ready");
              // Now do the actual trace
              doTrace(w, imageData, config);
            }
          };
        };
        waitForReady();
        return;
      }

      doTrace(workerRef.current, imageData, config);
    },
    [state, spawnWorker]
  );

  const doTrace = (worker: Worker, imageData: ImageData, config: TracerConfig) => {
    setError(null);
    setProgress(0);
    setState("tracing");

    const buffer = imageData.data.buffer.slice(0);
    worker.postMessage(
      {
        type: "trace",
        pixels: buffer,
        width: imageData.width,
        height: imageData.height,
        config,
      },
      [buffer]
    );
  };

  const cancel = useCallback(() => {
    if (workerRef.current && state === "tracing") {
      workerRef.current.terminate();
      spawnWorker();
    }
  }, [state, spawnWorker]);

  return { state, progress, svg, error, trace, cancel };
}
