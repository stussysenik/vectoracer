"use client";

import { Slider } from "../ui/slider";

interface ParamSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}

export function ParamSlider({ label, value, min, max, step, unit, onChange }: ParamSliderProps) {
  return <Slider label={label} value={value} min={min} max={max} step={step} unit={unit} onChange={onChange} />;
}
