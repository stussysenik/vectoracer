import type { TracerConfig } from "@/types/tracer";

export const DEFAULT_CONFIG: TracerConfig = {
  color_mode: "color",
  hierarchical: "stacked",
  filter_speckle: 4,
  color_precision: 6,
  layer_difference: 16,
  mode: "spline",
  corner_threshold: 60,
  length_threshold: 4.0,
  max_iterations: 10,
  splice_threshold: 45,
};

export const PRESETS: Record<string, Partial<TracerConfig>> = {
  bw: {
    color_mode: "binary",
    filter_speckle: 4,
    color_precision: 6,
    layer_difference: 16,
    mode: "spline",
    corner_threshold: 60,
    length_threshold: 4.0,
    splice_threshold: 45,
  },
  poster: {
    color_mode: "color",
    filter_speckle: 8,
    color_precision: 4,
    layer_difference: 32,
    mode: "spline",
    corner_threshold: 60,
    length_threshold: 4.0,
    splice_threshold: 45,
  },
  photo: {
    color_mode: "color",
    filter_speckle: 2,
    color_precision: 8,
    layer_difference: 8,
    mode: "spline",
    corner_threshold: 45,
    length_threshold: 3.0,
    splice_threshold: 45,
  },
};
