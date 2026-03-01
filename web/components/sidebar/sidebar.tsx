"use client";

import type { TracerConfig } from "@/types/tracer";
import { ParamGroup } from "./param-group";
import { ParamSlider } from "./param-slider";
import { ModeToggle } from "./mode-toggle";
import { Presets } from "./presets";
import { countPaths, formatFileSize, svgByteSize } from "@/lib/svg-utils";

interface SidebarProps {
  config: TracerConfig;
  onChange: (config: TracerConfig) => void;
  activePreset: string | null;
  onPreset: (preset: string) => void;
  svg: string | null;
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ config, onChange, activePreset, onPreset, svg, isOpen, onToggle }: SidebarProps) {
  const update = (key: keyof TracerConfig, value: number | string) => {
    onChange({ ...config, [key]: value });
  };

  return (
    <>
      {/* Toggle button — always visible, positioned to the left of the sidebar */}
      <button
        data-cy="sidebar-toggle"
        onClick={onToggle}
        className={`absolute z-20 w-10 h-10 flex items-center justify-center rounded-lg border-2 border-black bg-white hover:bg-black hover:text-white text-black transition-colors ${
          isOpen ? "top-3 right-[332px]" : "top-3 right-3"
        }`}
        title={isOpen ? "Hide sidebar" : "Show sidebar"}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          {isOpen ? (
            <polyline points="13 4 20 12 13 20" />
          ) : (
            <polyline points="11 4 4 12 11 20" />
          )}
        </svg>
      </button>

      <div
        className={`absolute top-0 right-0 h-full w-[320px] bg-white border-l-2 border-black overflow-y-auto transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="w-[320px]">
          {/* Stats */}
          {svg && (
            <div className="px-5 py-4 border-b-2 border-black">
              <div className="flex items-center justify-between text-base">
                <span className="font-medium">Paths</span>
                <span data-cy="sidebar-stat-paths-value" className="font-mono">{countPaths(svg)}</span>
              </div>
              <div className="flex items-center justify-between text-base mt-1">
                <span className="font-medium">Size</span>
                <span data-cy="sidebar-stat-size-value" className="font-mono">{formatFileSize(svgByteSize(svg))}</span>
              </div>
            </div>
          )}

          <ParamGroup label="Presets">
            <Presets activePreset={activePreset} onSelect={onPreset} />
          </ParamGroup>

          <ParamGroup label="Path Mode">
            <ModeToggle
              value={config.mode}
              options={[
                { label: "None", value: "none" },
                { label: "Polygon", value: "polygon" },
                { label: "Spline", value: "spline" },
              ]}
              onChange={(v) => update("mode", v)}
            />
          </ParamGroup>

          <ParamGroup label="Color">
            <ParamSlider
              label="Precision"
              value={config.color_precision}
              min={1}
              max={8}
              onChange={(v) => update("color_precision", v)}
            />
            <ParamSlider
              label="Layer diff"
              value={config.layer_difference}
              min={0}
              max={64}
              onChange={(v) => update("layer_difference", v)}
            />
          </ParamGroup>

          <ParamGroup label="Filtering">
            <ParamSlider
              label="Speckle"
              value={config.filter_speckle}
              min={1}
              max={32}
              onChange={(v) => update("filter_speckle", v)}
            />
          </ParamGroup>

          <ParamGroup label="Curves">
            <ParamSlider
              label="Corner"
              value={config.corner_threshold}
              min={0}
              max={180}
              unit="deg"
              onChange={(v) => update("corner_threshold", v)}
            />
            <ParamSlider
              label="Length"
              value={config.length_threshold}
              min={0}
              max={20}
              step={0.5}
              onChange={(v) => update("length_threshold", v)}
            />
            <ParamSlider
              label="Splice"
              value={config.splice_threshold}
              min={0}
              max={180}
              unit="deg"
              onChange={(v) => update("splice_threshold", v)}
            />
          </ParamGroup>

          <ParamGroup label="Hierarchy" defaultOpen={false}>
            <ModeToggle
              value={config.hierarchical}
              options={[
                { label: "Stacked", value: "stacked" },
                { label: "Cutout", value: "cutout" },
              ]}
              onChange={(v) => update("hierarchical", v)}
            />
          </ParamGroup>
        </div>
      </div>
    </>
  );
}
