mod config;

use config::TracerConfig;
use std::f64::consts::PI;
use visioncortex::color_clusters::{KeyingAction, Runner, RunnerConfig, HIERARCHICAL_MAX};
use visioncortex::{Color, ColorImage, PathSimplifyMode, PointF64};
use wasm_bindgen::prelude::*;

#[wasm_bindgen(start)]
pub fn init_panic_hook() {
    console_error_panic_hook::set_once();
}

fn parse_mode(mode: &str) -> PathSimplifyMode {
    match mode {
        "none" => PathSimplifyMode::None,
        "polygon" => PathSimplifyMode::Polygon,
        _ => PathSimplifyMode::Spline,
    }
}

fn build_runner_config(cfg: &TracerConfig, width: usize, height: usize) -> RunnerConfig {
    RunnerConfig {
        diagonal: cfg.layer_difference == 0,
        hierarchical: HIERARCHICAL_MAX,
        batch_size: 25600,
        good_min_area: cfg.filter_speckle * cfg.filter_speckle,
        good_max_area: width * height,
        is_same_color_a: (8 - cfg.color_precision).max(0),
        is_same_color_b: 1,
        deepen_diff: cfg.layer_difference,
        hollow_neighbours: 1,
        key_color: Color::default(),
        keying_action: KeyingAction::Discard,
    }
}

fn clusters_to_svg(
    clusters: &visioncortex::color_clusters::Clusters,
    width: usize,
    height: usize,
    cfg: &TracerConfig,
) -> String {
    let view = clusters.view();
    let mode = parse_mode(&cfg.mode);
    let corner_threshold = cfg.corner_threshold * PI / 180.0;
    let splice_threshold = cfg.splice_threshold * PI / 180.0;

    let mut svg = format!(
        r#"<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {} {}" width="{}" height="{}">"#,
        width, height, width, height
    );

    for cluster_index in view.clusters_output.iter().rev() {
        let cluster = view.get_cluster(*cluster_index);
        if cluster.area() == 0 {
            continue;
        }
        let color = cluster.residue_color();
        if color.a == 0 {
            continue;
        }
        let paths = cluster.to_compound_path(
            &view,
            false,
            mode,
            corner_threshold,
            cfg.length_threshold,
            cfg.max_iterations,
            splice_threshold,
        );
        let (d, offset) = paths.to_svg_string(true, PointF64::default(), Some(2));
        if d.is_empty() {
            continue;
        }
        let hex = color.to_hex_string();
        if offset.x.abs() < 0.01 && offset.y.abs() < 0.01 {
            svg.push_str(&format!(r#"<path d="{}" fill="{}"/>"#, d, hex));
        } else {
            svg.push_str(&format!(
                r#"<path d="{}" fill="{}" transform="translate({:.2},{:.2})"/>"#,
                d, hex, offset.x, offset.y
            ));
        }
    }

    svg.push_str("</svg>");
    svg
}

/// Synchronous one-shot trace for small images
#[wasm_bindgen]
pub fn trace_image(pixels: &[u8], width: usize, height: usize, config_json: &str) -> String {
    let cfg: TracerConfig =
        serde_json::from_str(config_json).unwrap_or_default();

    let image = ColorImage {
        pixels: pixels.to_vec(),
        width,
        height,
    };

    let runner_cfg = build_runner_config(&cfg, width, height);
    let runner = Runner::new(runner_cfg, image);
    let clusters = runner.run();

    clusters_to_svg(&clusters, width, height, &cfg)
}

/// Progressive tracer session for large images (tick-based)
#[wasm_bindgen]
pub struct TracerSession {
    stage: Stage,
    width: usize,
    height: usize,
    config: TracerConfig,
    svg_result: Option<String>,
}

enum Stage {
    New(Runner),
    Clustering(visioncortex::color_clusters::IncrementalBuilder),
    Done(visioncortex::color_clusters::Clusters),
    Finished,
}

#[wasm_bindgen]
impl TracerSession {
    #[wasm_bindgen(constructor)]
    pub fn new(pixels: &[u8], width: usize, height: usize, config_json: &str) -> TracerSession {
        let cfg: TracerConfig =
            serde_json::from_str(config_json).unwrap_or_default();

        let image = ColorImage {
            pixels: pixels.to_vec(),
            width,
            height,
        };

        let runner_cfg = build_runner_config(&cfg, width, height);
        let runner = Runner::new(runner_cfg, image);

        TracerSession {
            stage: Stage::New(runner),
            width,
            height,
            config: cfg,
            svg_result: None,
        }
    }

    /// Call repeatedly. Returns true when done.
    pub fn tick(&mut self) -> bool {
        match std::mem::replace(&mut self.stage, Stage::Finished) {
            Stage::New(runner) => {
                let builder = runner.start();
                self.stage = Stage::Clustering(builder);
                false
            }
            Stage::Clustering(mut builder) => {
                // Process multiple ticks per call for efficiency
                for _ in 0..10 {
                    if builder.tick() {
                        let clusters = builder.result();
                        self.stage = Stage::Done(clusters);
                        return false;
                    }
                }
                self.stage = Stage::Clustering(builder);
                false
            }
            Stage::Done(clusters) => {
                let svg = clusters_to_svg(&clusters, self.width, self.height, &self.config);
                self.svg_result = Some(svg);
                self.stage = Stage::Finished;
                true
            }
            Stage::Finished => true,
        }
    }

    /// Progress percentage 0-100
    pub fn progress(&self) -> u32 {
        match &self.stage {
            Stage::New(_) => 0,
            Stage::Clustering(builder) => {
                // Clustering is ~80% of the work, vectorization is ~20%
                let p = builder.progress();
                (p as f64 * 0.8) as u32
            }
            Stage::Done(_) => 80,
            Stage::Finished => 100,
        }
    }

    /// Get SVG result (only valid after tick() returns true)
    pub fn result(&self) -> String {
        self.svg_result.clone().unwrap_or_default()
    }
}
