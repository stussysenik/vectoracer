"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { TracerConfig } from "@/types/tracer";
import type { OutputTab } from "@/components/output/tab-bar";
import { DEFAULT_CONFIG, PRESETS } from "@/lib/tracer-config";
import { downloadSvg } from "@/lib/svg-utils";
import { useTracer } from "@/hooks/use-tracer";
import { useDropZone } from "@/hooks/use-drop-zone";
import { AppShell } from "@/components/app-shell";

export default function Home() {
  const [imageData, setImageData] = useState<ImageData | null>(null);
  const [filename, setFilename] = useState<string | null>(null);
  const [config, setConfig] = useState<TracerConfig>(DEFAULT_CONFIG);
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<OutputTab>("preview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showComparison, setShowComparison] = useState(false);
  const [clipPercent, setClipPercent] = useState(50);

  const tracer = useTracer();
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null);

  const handleImageLoad = useCallback(
    (data: ImageData, file: File) => {
      setImageData(data);
      setFilename(file.name);
      setActiveTab("preview");

      // Auto-trace on load
      if (tracer.state === "ready") {
        tracer.trace(data, config);
      }
    },
    [tracer, config]
  );

  const dropZone = useDropZone(handleImageLoad);

  // Re-trace when config changes (debounced)
  const configRef = useRef(config);
  configRef.current = config;

  const imageDataRef = useRef(imageData);
  imageDataRef.current = imageData;

  const tracerRef = useRef(tracer);
  tracerRef.current = tracer;

  useEffect(() => {
    if (!imageDataRef.current || tracerRef.current.state !== "ready") return;

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (imageDataRef.current && tracerRef.current.state === "ready") {
        tracerRef.current.trace(imageDataRef.current, configRef.current);
      }
    }, 300);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [config]); // eslint-disable-line react-hooks/exhaustive-deps

  // Also trace when worker becomes ready and we have an image waiting
  const prevState = useRef(tracer.state);
  useEffect(() => {
    if (prevState.current === "loading" && tracer.state === "ready" && imageData) {
      tracer.trace(imageData, configRef.current);
    }
    prevState.current = tracer.state;
  }, [tracer.state, imageData]); // eslint-disable-line react-hooks/exhaustive-deps

  const handlePreset = useCallback(
    (presetId: string) => {
      const preset = PRESETS[presetId];
      if (!preset) return;
      setActivePreset(presetId);
      setConfig((prev) => ({ ...prev, ...preset }));
    },
    []
  );

  const handleConfigChange = useCallback((newConfig: TracerConfig) => {
    setActivePreset(null);
    setConfig(newConfig);
  }, []);

  const handleExport = useCallback(() => {
    if (tracer.svg && filename) {
      downloadSvg(tracer.svg, filename);
    }
  }, [tracer.svg, filename]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const meta = e.metaKey || e.ctrlKey;

      if (meta && e.key === "o") {
        e.preventDefault();
        dropZone.openFilePicker();
      }
      if (meta && e.key === "s" && tracer.svg) {
        e.preventDefault();
        handleExport();
      }
      if (e.key === " " && imageData) {
        e.preventDefault();
        setShowComparison((prev) => !prev);
      }
      if (meta && e.key === "0" && imageData) {
        e.preventDefault();
        // Fit to view handled via custom event
        window.dispatchEvent(new CustomEvent("vectoracer:fit"));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [imageData, tracer.svg, handleExport, dropZone]);

  return (
    <AppShell
      imageData={imageData}
      svg={tracer.svg}
      filename={filename}
      config={config}
      onConfigChange={handleConfigChange}
      activePreset={activePreset}
      onPreset={handlePreset}
      tracerState={tracer.state}
      progress={tracer.progress}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      sidebarOpen={sidebarOpen}
      onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
      showComparison={showComparison}
      onToggleComparison={() => setShowComparison(!showComparison)}
      clipPercent={clipPercent}
      onClipChange={setClipPercent}
      dropZoneProps={dropZone}
      onExport={handleExport}
    />
  );
}
