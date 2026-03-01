"use client";

interface ModeToggleProps {
  value: string;
  options: { label: string; value: string }[];
  onChange: (value: string) => void;
}

export function ModeToggle({ value, options, onChange }: ModeToggleProps) {
  return (
    <div className="flex border-2 border-black rounded-xl overflow-hidden">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`flex-1 px-4 py-3 text-base font-medium transition-colors duration-200 ${
            value === opt.value
              ? "bg-black text-white"
              : "bg-white text-black hover:bg-neutral-50"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
