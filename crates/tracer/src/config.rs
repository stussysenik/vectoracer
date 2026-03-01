use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Clone, Debug)]
pub struct TracerConfig {
    #[serde(default = "default_color_mode")]
    pub color_mode: String,
    #[serde(default = "default_hierarchical")]
    pub hierarchical: String,
    #[serde(default = "default_filter_speckle")]
    pub filter_speckle: usize,
    #[serde(default = "default_color_precision")]
    pub color_precision: i32,
    #[serde(default = "default_layer_difference")]
    pub layer_difference: i32,
    #[serde(default = "default_mode")]
    pub mode: String,
    #[serde(default = "default_corner_threshold")]
    pub corner_threshold: f64,
    #[serde(default = "default_length_threshold")]
    pub length_threshold: f64,
    #[serde(default = "default_max_iterations")]
    pub max_iterations: usize,
    #[serde(default = "default_splice_threshold")]
    pub splice_threshold: f64,
}

impl Default for TracerConfig {
    fn default() -> Self {
        Self {
            color_mode: default_color_mode(),
            hierarchical: default_hierarchical(),
            filter_speckle: default_filter_speckle(),
            color_precision: default_color_precision(),
            layer_difference: default_layer_difference(),
            mode: default_mode(),
            corner_threshold: default_corner_threshold(),
            length_threshold: default_length_threshold(),
            max_iterations: default_max_iterations(),
            splice_threshold: default_splice_threshold(),
        }
    }
}

fn default_color_mode() -> String { "color".into() }
fn default_hierarchical() -> String { "stacked".into() }
fn default_filter_speckle() -> usize { 4 }
fn default_color_precision() -> i32 { 6 }
fn default_layer_difference() -> i32 { 16 }
fn default_mode() -> String { "spline".into() }
fn default_corner_threshold() -> f64 { 60.0 }
fn default_length_threshold() -> f64 { 4.0 }
fn default_max_iterations() -> usize { 10 }
fn default_splice_threshold() -> f64 { 45.0 }
