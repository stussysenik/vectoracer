"use client";

import { Button } from "../ui/button";

interface ZoomControlsProps {
  scale: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
}

export function ZoomControls({ scale, onZoomIn, onZoomOut, onFit }: ZoomControlsProps) {
  return (
    <div className="absolute bottom-5 left-5 flex items-center gap-1 bg-white border-2 border-black rounded-xl p-1">
      <Button data-cy="zoom-out" size="sm" variant="ghost" onClick={onZoomOut}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </Button>
      <span data-cy="zoom-percent" className="text-base font-mono font-bold px-2 min-w-[64px] text-center">
        {Math.round(scale * 100)}%
      </span>
      <Button data-cy="zoom-in" size="sm" variant="ghost" onClick={onZoomIn}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </Button>
      <div className="w-px h-6 bg-black mx-1" />
      <Button data-cy="zoom-fit" size="sm" variant="ghost" onClick={onFit}>
        Fit
      </Button>
    </div>
  );
}
