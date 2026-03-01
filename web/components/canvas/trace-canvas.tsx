"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";

interface TraceCanvasProps {
  imageData: ImageData | null;
  svg: string | null;
  transform: { x: number; y: number; scale: number };
  containerRef: React.RefObject<HTMLDivElement | null>;
  showBefore: boolean;
  clipPercent: number;
  onWheel: (e: React.WheelEvent) => void;
  onPointerDown: (e: React.PointerEvent) => void;
  onPointerMove: (e: React.PointerEvent) => void;
  onPointerUp: () => void;
}

export function TraceCanvas({
  imageData,
  svg,
  transform,
  containerRef,
  showBefore,
  clipPercent,
  onWheel,
  onPointerDown,
  onPointerMove,
  onPointerUp,
}: TraceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!imageData || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = imageData.width;
    canvas.height = imageData.height;
    const ctx = canvas.getContext("2d")!;
    ctx.putImageData(imageData, 0, 0);
  }, [imageData]);

  const transformStyle = useMemo(() => ({
    transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
    transformOrigin: "0 0" as const,
  }), [transform.x, transform.y, transform.scale]);

  const handleWheelCapture = useCallback(
    (e: React.WheelEvent) => {
      e.stopPropagation();
      onWheel(e);
    },
    [onWheel]
  );

  if (!imageData) return null;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden bg-neutral-100 cursor-grab active:cursor-grabbing"
      onWheel={handleWheelCapture}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      {/* Transparent checkerboard pattern */}
      <div
        className="absolute"
        style={{
          ...transformStyle,
          width: imageData.width,
          height: imageData.height,
          backgroundImage:
            "repeating-conic-gradient(#e5e5e5 0% 25%, #fff 0% 50%)",
          backgroundSize: "16px 16px",
        }}
      />

      {/* Raster canvas (before) */}
      <canvas
        ref={canvasRef}
        className="absolute"
        style={{
          ...transformStyle,
          imageRendering: transform.scale > 4 ? "pixelated" : "auto",
          clipPath: showBefore ? `inset(0 ${100 - clipPercent}% 0 0)` : undefined,
          opacity: showBefore || !svg ? 1 : 0,
        }}
      />

      {/* SVG overlay (after) */}
      <div
        className="absolute"
        style={{
          ...transformStyle,
          width: imageData.width,
          height: imageData.height,
          clipPath: showBefore ? `inset(0 0 0 ${clipPercent}%)` : undefined,
          opacity: svg ? 1 : 0,
          transition: "opacity 0.15s ease-out",
        }}
        dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
      />
    </div>
  );
}
