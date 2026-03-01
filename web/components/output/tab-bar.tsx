"use client";

export type OutputTab = "preview" | "code" | "export";

interface TabBarProps {
  active: OutputTab;
  onChange: (tab: OutputTab) => void;
}

const tabs: { id: OutputTab; label: string }[] = [
  { id: "preview", label: "Preview" },
  { id: "code", label: "SVG Code" },
  { id: "export", label: "Export" },
];

export function TabBar({ active, onChange }: TabBarProps) {
  return (
    <div className="flex items-center gap-1 px-5 py-3 border-t-2 border-black bg-white">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          data-cy={`tab-${tab.id}`}
          onClick={() => onChange(tab.id)}
          className={`px-5 py-2.5 text-base font-bold rounded-xl transition-colors duration-200 ${
            active === tab.id
              ? "bg-black text-white"
              : "text-neutral-400 hover:text-black hover:bg-neutral-50"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
