"use client";

import { useState } from "react";

interface ParamGroupProps {
  label: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function ParamGroup({ label, defaultOpen = true, children }: ParamGroupProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div data-cy={`group-${label.toLowerCase().replace(/\s+/g, "-")}`} className="border-b-2 border-black">
      <button
        data-cy={`group-toggle-${label.toLowerCase().replace(/\s+/g, "-")}`}
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-5 py-4 text-sm uppercase tracking-widest font-bold text-black hover:bg-neutral-50 transition-colors"
      >
        {label}
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && <div className="px-5 pb-5 space-y-4">{children}</div>}
    </div>
  );
}
