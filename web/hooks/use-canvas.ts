"use client";

import { useCallback, useRef, useState } from "react";

interface Transform {
  x: number;
  y: number;
  scale: number;
}

interface UseCanvasReturn {
  transform: Transform;
  containerRef: React.RefObject<HTMLDivElement | null>;
  handleWheel: (e: React.WheelEvent) => void;
  handlePointerDown: (e: React.PointerEvent) => void;
  handlePointerMove: (e: React.PointerEvent) => void;
  handlePointerUp: () => void;
  fitToView: (imageWidth: number, imageHeight: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;
}

const MIN_SCALE = 0.1;
const MAX_SCALE = 20;
const ZOOM_FACTOR = 1.15;

export function useCanvas(): UseCanvasReturn {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState<Transform>({ x: 0, y: 0, scale: 1 });
  const isPanning = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });

  // RAF throttle: keep a live ref of the latest transform so handlers
  // can read it without depending on React state (avoids stale closures).
  const transformRef = useRef(transform);
  const rafId = useRef(0);

  const commitTransform = useCallback((next: Transform) => {
    transformRef.current = next;
    if (!rafId.current) {
      rafId.current = requestAnimationFrame(() => {
        rafId.current = 0;
        setTransform(transformRef.current);
      });
    }
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const prev = transformRef.current;
    const direction = e.deltaY < 0 ? 1 : -1;
    const factor = direction > 0 ? ZOOM_FACTOR : 1 / ZOOM_FACTOR;
    const newScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, prev.scale * factor));
    const ratio = newScale / prev.scale;

    commitTransform({
      x: mouseX - (mouseX - prev.x) * ratio,
      y: mouseY - (mouseY - prev.y) * ratio,
      scale: newScale,
    });
  }, [commitTransform]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (e.button === 1 || (e.button === 0 && e.altKey)) {
      isPanning.current = true;
      lastPointer.current = { x: e.clientX, y: e.clientY };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isPanning.current) return;
    const dx = e.clientX - lastPointer.current.x;
    const dy = e.clientY - lastPointer.current.y;
    lastPointer.current = { x: e.clientX, y: e.clientY };

    const prev = transformRef.current;
    commitTransform({
      ...prev,
      x: prev.x + dx,
      y: prev.y + dy,
    });
  }, [commitTransform]);

  const handlePointerUp = useCallback(() => {
    isPanning.current = false;
  }, []);

  const fitToView = useCallback((imageWidth: number, imageHeight: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const padding = 40;
    const scaleX = Math.max(0.01, (rect.width - padding * 2) / imageWidth);
    const scaleY = Math.max(0.01, (rect.height - padding * 2) / imageHeight);
    const scale = Math.min(scaleX, scaleY, 1);
    const x = (rect.width - imageWidth * scale) / 2;
    const y = (rect.height - imageHeight * scale) / 2;
    const next = { x, y, scale };
    transformRef.current = next;
    setTransform(next);
  }, []);

  const zoomIn = useCallback(() => {
    const prev = transformRef.current;
    const newScale = Math.min(MAX_SCALE, prev.scale * ZOOM_FACTOR);
    const next = { ...prev, scale: newScale };
    transformRef.current = next;
    setTransform(next);
  }, []);

  const zoomOut = useCallback(() => {
    const prev = transformRef.current;
    const newScale = Math.max(MIN_SCALE, prev.scale / ZOOM_FACTOR);
    const next = { ...prev, scale: newScale };
    transformRef.current = next;
    setTransform(next);
  }, []);

  const resetZoom = useCallback(() => {
    const next = { x: 0, y: 0, scale: 1 };
    transformRef.current = next;
    setTransform(next);
  }, []);

  return {
    transform,
    containerRef,
    handleWheel,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    fitToView,
    zoomIn,
    zoomOut,
    resetZoom,
  };
}
