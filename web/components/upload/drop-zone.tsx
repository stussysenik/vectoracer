"use client";

interface DropZoneProps {
  isDragging: boolean;
  onDragEnter: (e: React.DragEvent) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onOpenFile: () => void;
}

export function DropZone({
  isDragging,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop,
  onOpenFile,
}: DropZoneProps) {
  return (
    <div
      data-cy="drop-zone"
      className="flex-1 flex items-center justify-center"
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      {isDragging && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/90">
          <div className="border-4 border-dashed border-black rounded-3xl p-20 transition-colors duration-300">
            <p className="text-3xl font-bold">Drop it here</p>
          </div>
        </div>
      )}

      <button
        onClick={onOpenFile}
        className="text-center space-y-6 max-w-lg p-16 border-2 border-dashed border-neutral-300 rounded-3xl hover:border-black transition-colors cursor-pointer group"
      >
        <div className="w-24 h-24 mx-auto rounded-2xl border-2 border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </div>
        <div>
          <p className="text-2xl font-bold">
            Upload your image
          </p>
          <p className="text-lg text-text-muted mt-2">
            Drop or click to trace
          </p>
          <p className="text-base text-neutral-400 mt-1">PNG, JPG, BMP, WebP</p>
        </div>
      </button>
    </div>
  );
}
