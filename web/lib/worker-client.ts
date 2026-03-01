import type { WorkerMessage, WorkerResponse } from "@/types/tracer";

export function createWorker(): Worker {
  return new Worker(new URL("../workers/trace.worker.ts", import.meta.url));
}

export function postWorkerMessage(worker: Worker, message: WorkerMessage, transfer?: Transferable[]) {
  worker.postMessage(message, transfer ?? []);
}

export function onWorkerMessage(worker: Worker, handler: (response: WorkerResponse) => void) {
  worker.onmessage = (e: MessageEvent<WorkerResponse>) => {
    handler(e.data);
  };
}
