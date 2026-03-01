"use client";

import { Button } from "../ui/button";
import { downloadSvg, downloadPng, formatFileSize, svgByteSize, countPaths } from "@/lib/svg-utils";

interface ExportMenuProps {
  svg: string;
  filename: string;
  imageWidth: number;
  imageHeight: number;
}

export function ExportMenu({ svg, filename, imageWidth, imageHeight }: ExportMenuProps) {
  return (
    <div className="p-8 space-y-8">
      <div className="space-y-4">
        <h3 className="text-lg font-bold">Export</h3>
        <div className="grid grid-cols-2 gap-4">
          <Button
            data-cy="btn-download-svg"
            variant="secondary"
            size="lg"
            className="flex-col h-auto py-6"
            onClick={() => downloadSvg(svg, filename)}
          >
            <span className="text-lg font-bold">SVG</span>
            <span className="text-sm text-text-muted">Vector</span>
          </Button>
          <Button
            data-cy="btn-download-png"
            variant="secondary"
            size="lg"
            className="flex-col h-auto py-6"
            onClick={() => downloadPng(svg, imageWidth, imageHeight, filename)}
          >
            <span className="text-lg font-bold">PNG</span>
            <span className="text-sm text-text-muted">Raster</span>
          </Button>
        </div>
      </div>
      <div className="space-y-3 text-base">
        <div className="flex justify-between">
          <span className="text-text-muted">Dimensions</span>
          <span data-cy="stat-dimensions" className="font-mono font-bold">{imageWidth} x {imageHeight}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-muted">Paths</span>
          <span data-cy="stat-paths" className="font-mono font-bold">{countPaths(svg)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-muted">Size</span>
          <span data-cy="stat-size" className="font-mono font-bold">{formatFileSize(svgByteSize(svg))}</span>
        </div>
      </div>
    </div>
  );
}
