export interface TracerConfig {
  color_mode: "color" | "binary";
  hierarchical: "stacked" | "cutout";
  filter_speckle: number;
  color_precision: number;
  layer_difference: number;
  mode: "none" | "polygon" | "spline";
  corner_threshold: number;
  length_threshold: number;
  max_iterations: number;
  splice_threshold: number;
}

export type WorkerMessage =
  | { type: "init" }
  | { type: "trace"; pixels: ArrayBuffer; width: number; height: number; config: TracerConfig }
  | { type: "cancel" };

export type WorkerResponse =
  | { type: "ready" }
  | { type: "progress"; percent: number }
  | { type: "result"; svg: string }
  | { type: "error"; message: string };

export type TracerState = "idle" | "loading" | "ready" | "tracing";
