"use client";

interface PresetsProps {
  activePreset: string | null;
  onSelect: (preset: string) => void;
}

const presets = [
  { id: "bw", label: "B&W" },
  { id: "poster", label: "Poster" },
  { id: "photo", label: "Photo" },
];

export function Presets({ activePreset, onSelect }: PresetsProps) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {presets.map((p) => (
        <button
          key={p.id}
          onClick={() => onSelect(p.id)}
          className={`flex items-center justify-center p-4 rounded-xl border-2 text-base font-bold transition-colors duration-200 active:scale-[0.97] ${
            activePreset === p.id
              ? "border-black bg-black text-white"
              : "border-black bg-white text-black hover:bg-neutral-50"
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
