"use client";

interface SliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  label?: string;
  unit?: string;
}

export function Slider({ value, min, max, step = 1, onChange, label, unit }: SliderProps) {
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div className="flex items-center gap-3">
      {label && (
        <span className="text-sm text-text-secondary min-w-[80px] shrink-0">{label}</span>
      )}
      <input
        data-cy={label ? `slider-range-${label.toLowerCase().replace(/\s+/g, "-")}` : undefined}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 h-2 rounded-full appearance-none cursor-pointer bg-neutral-200
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:w-5
          [&::-webkit-slider-thumb]:h-5
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-black
          [&::-webkit-slider-thumb]:border-2
          [&::-webkit-slider-thumb]:border-white
          [&::-webkit-slider-thumb]:shadow-[0_0_0_2px_black]
          [&::-webkit-slider-thumb]:transition-transform
          [&::-webkit-slider-thumb]:duration-200
          hover:[&::-webkit-slider-thumb]:scale-110"
        style={{
          background: `linear-gradient(to right, black ${percent}%, #e5e5e5 ${percent}%)`,
        }}
      />
      <input
        data-cy={label ? `slider-number-${label.toLowerCase().replace(/\s+/g, "-")}` : undefined}
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          const v = Number(e.target.value);
          if (!isNaN(v) && v >= min && v <= max) onChange(v);
        }}
        className="w-16 h-9 text-sm text-center font-mono bg-white border-2 border-black rounded-lg shrink-0
          text-black focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
      />
      {unit && <span className="text-sm text-text-muted shrink-0">{unit}</span>}
    </div>
  );
}
