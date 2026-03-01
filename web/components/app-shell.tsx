"use client";

import { useEffect, useRef } from "react";
import type { TracerConfig } from "@/types/tracer";
import type { OutputTab } from "./output/tab-bar";
import { TopBar } from "./top-bar";
import { ProgressBar } from "./ui/progress-bar";
import { TraceCanvas } from "./canvas/trace-canvas";
import { ZoomControls } from "./canvas/zoom-controls";
import { BeforeAfter } from "./canvas/before-after";
import { Sidebar } from "./sidebar/sidebar";
import { DropZone } from "./upload/drop-zone";
import { TabBar } from "./output/tab-bar";
import { SvgViewer } from "./output/svg-viewer";
import { ExportMenu } from "./output/export-menu";
import { useCanvas } from "@/hooks/use-canvas";

interface AppShellProps {
  imageData: ImageData | null;
  svg: string | null;
  filename: string | null;
  config: TracerConfig;
  onConfigChange: (config: TracerConfig) => void;
  activePreset: string | null;
  onPreset: (preset: string) => void;
  tracerState: string;
  progress: number;
  activeTab: OutputTab;
  onTabChange: (tab: OutputTab) => void;
  sidebarOpen: boolean;
  onSidebarToggle: () => void;
  showComparison: boolean;
  onToggleComparison: () => void;
  clipPercent: number;
  onClipChange: (percent: number) => void;
  dropZoneProps: {
    isDragging: boolean;
    fileInputRef: React.RefObject<HTMLInputElement | null>;
    handleDragEnter: (e: React.DragEvent) => void;
    handleDragLeave: (e: React.DragEvent) => void;
    handleDragOver: (e: React.DragEvent) => void;
    handleDrop: (e: React.DragEvent) => void;
    handleFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
    openFilePicker: () => void;
  };
  onExport: () => void;
}

export function AppShell({
  imageData,
  svg,
  filename,
  config,
  onConfigChange,
  activePreset,
  onPreset,
  tracerState,
  progress,
  activeTab,
  onTabChange,
  sidebarOpen,
  onSidebarToggle,
  showComparison,
  onToggleComparison,
  clipPercent,
  onClipChange,
  dropZoneProps,
  onExport,
}: AppShellProps) {
  const canvas = useCanvas();
  const prevImageRef = useRef<ImageData | null>(null);

  // Auto-fit when a new image is loaded
  useEffect(() => {
    if (imageData && imageData !== prevImageRef.current) {
      prevImageRef.current = imageData;
      // Double-RAF to ensure layout is complete before measuring
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          canvas.fitToView(imageData.width, imageData.height);
        });
      });
    }
  }, [imageData, canvas]);

  return (
    <div
      className="h-dvh flex flex-col"
      onDragEnter={dropZoneProps.handleDragEnter}
      onDragLeave={dropZoneProps.handleDragLeave}
      onDragOver={dropZoneProps.handleDragOver}
      onDrop={dropZoneProps.handleDrop}
    >
      <TopBar
        filename={filename}
        hasResult={!!svg}
        onExport={onExport}
        onOpen={dropZoneProps.openFilePicker}
      />
      <ProgressBar percent={progress} show={tracerState === "tracing"} />

      <div className="flex-1 flex overflow-hidden relative">
        {/* Main canvas area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {imageData ? (
            <>
              {activeTab === "preview" && (
                <div className="flex-1 relative overflow-hidden">
                  <TraceCanvas
                    imageData={imageData}
                    svg={svg}
                    transform={canvas.transform}
                    containerRef={canvas.containerRef}
                    showBefore={showComparison}
                    clipPercent={clipPercent}
                    onWheel={canvas.handleWheel}
                    onPointerDown={canvas.handlePointerDown}
                    onPointerMove={canvas.handlePointerMove}
                    onPointerUp={canvas.handlePointerUp}
                  />
                  <BeforeAfter
                    show={showComparison}
                    clipPercent={clipPercent}
                    onChange={onClipChange}
                  />
                  <ZoomControls
                    scale={canvas.transform.scale}
                    onZoomIn={canvas.zoomIn}
                    onZoomOut={canvas.zoomOut}
                    onFit={() => {
                      if (imageData) canvas.fitToView(imageData.width, imageData.height);
                    }}
                  />
                  {/* Comparison toggle */}
                  {svg && (
                    <button
                      data-cy="btn-compare"
                      onClick={onToggleComparison}
                      className={`absolute bottom-5 right-5 px-5 py-2.5 text-base font-bold rounded-xl border-2 transition-colors ${
                        showComparison
                          ? "bg-black border-black text-white"
                          : "bg-white border-black text-black hover:bg-neutral-50"
                      }`}
                    >
                      Compare
                    </button>
                  )}
                </div>
              )}
              {activeTab === "code" && svg && (
                <div className="flex-1 overflow-hidden">
                  <SvgViewer svg={svg} />
                </div>
              )}
              {activeTab === "export" && svg && (
                <div className="flex-1 overflow-auto">
                  <ExportMenu
                    svg={svg}
                    filename={filename || "image.svg"}
                    imageWidth={imageData.width}
                    imageHeight={imageData.height}
                  />
                </div>
              )}
              {svg && <TabBar active={activeTab} onChange={onTabChange} />}
            </>
          ) : (
            <DropZone
              isDragging={dropZoneProps.isDragging}
              onDragEnter={dropZoneProps.handleDragEnter}
              onDragLeave={dropZoneProps.handleDragLeave}
              onDragOver={dropZoneProps.handleDragOver}
              onDrop={dropZoneProps.handleDrop}
              onOpenFile={dropZoneProps.openFilePicker}
            />
          )}
        </div>

        {/* Sidebar */}
        {imageData && (
          <Sidebar
            config={config}
            onChange={onConfigChange}
            activePreset={activePreset}
            onPreset={onPreset}
            svg={svg}
            isOpen={sidebarOpen}
            onToggle={onSidebarToggle}
          />
        )}
      </div>

      {/* Hidden file input for the whole app */}
      <input
        data-cy="file-input"
        ref={dropZoneProps.fileInputRef}
        type="file"
        accept="image/*"
        onChange={dropZoneProps.handleFileSelect}
        className="sr-only"
      />
    </div>
  );
}
