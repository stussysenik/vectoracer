"use client";

import { useCallback, useRef, useState } from "react";

interface BeforeAfterProps {
  show: boolean;
  clipPercent: number;
  onChange: (percent: number) => void;
}

export function BeforeAfter({ show, clipPercent, onChange }: BeforeAfterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = useCallback(
    (clientX: number) => {
      const container = containerRef.current?.parentElement;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const percent = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
      onChange(percent);
    },
    [onChange]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.stopPropagation();
      setIsDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      handleMove(e.clientX);
    },
    [handleMove]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  if (!show) return null;

  return (
    <div ref={containerRef} className="absolute inset-0 z-10 pointer-events-none">
      <div
        className="absolute top-0 bottom-0 w-1 bg-black pointer-events-auto cursor-col-resize"
        style={{ left: `${clipPercent}%` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black flex items-center justify-center shadow-lg">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-white">
            <polyline points="8 4 4 12 8 20" />
            <polyline points="16 4 20 12 16 20" />
          </svg>
        </div>
      </div>
      {/* Labels */}
      <div data-cy="label-before" className="absolute top-4 left-4 px-3 py-1 text-sm uppercase tracking-wider font-bold bg-white border-2 border-black rounded-lg">
        Before
      </div>
      <div data-cy="label-after" className="absolute top-4 right-4 px-3 py-1 text-sm uppercase tracking-wider font-bold bg-white border-2 border-black rounded-lg">
        After
      </div>
    </div>
  );
}
