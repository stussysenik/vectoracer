"use client";

export function WindowChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-surface-raised overflow-hidden shadow-2xl">
      <div className="flex items-center gap-2 px-4 h-10 border-b border-border bg-surface-overlay/50">
        <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <div className="w-3 h-3 rounded-full bg-[#28c840]" />
      </div>
      {children}
    </div>
  );
}
