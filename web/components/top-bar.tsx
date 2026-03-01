"use client";

import { Button } from "./ui/button";

interface TopBarProps {
  filename: string | null;
  hasResult: boolean;
  onExport: () => void;
  onOpen: () => void;
}

export function TopBar({ filename, hasResult, onExport, onOpen }: TopBarProps) {
  return (
    <div className="flex items-center justify-between h-16 px-6 border-b-2 border-black bg-white">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold tracking-tight">
          vectoracer
        </h1>
        {filename && (
          <>
            <span className="text-text-muted">/</span>
            <span data-cy="filename" className="text-base text-text-secondary font-mono truncate max-w-[300px]">
              {filename}
            </span>
          </>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Button data-cy="btn-open" size="sm" variant="ghost" onClick={onOpen}>
          Open
        </Button>
        {hasResult && (
          <Button data-cy="btn-export-svg" size="sm" variant="primary" onClick={onExport}>
            Export SVG
          </Button>
        )}
      </div>
    </div>
  );
}
