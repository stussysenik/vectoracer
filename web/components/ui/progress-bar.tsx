"use client";

interface ProgressBarProps {
  percent: number;
  show: boolean;
}

export function ProgressBar({ percent, show }: ProgressBarProps) {
  if (!show) return null;

  return (
    <div className="h-1 w-full bg-neutral-200 overflow-hidden">
      <div
        className="h-full bg-black transition-[width] duration-300 ease-out relative"
        style={{ width: `${percent}%` }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          style={{ animation: "shimmer 1.5s infinite" }}
        />
      </div>
    </div>
  );
}
