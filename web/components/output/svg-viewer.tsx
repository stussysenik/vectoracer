"use client";

import { useRef, useCallback } from "react";

interface SvgViewerProps {
  svg: string;
}

export function SvgViewer({ svg }: SvgViewerProps) {
  const preRef = useRef<HTMLPreElement>(null);

  const copyToClipboard = useCallback(() => {
    navigator.clipboard.writeText(svg);
  }, [svg]);

  const lines = svg.split("\n");

  return (
    <div className="relative h-full">
      <button
        data-cy="btn-copy"
        onClick={copyToClipboard}
        className="absolute top-4 right-4 z-10 px-4 py-2 text-sm font-bold text-black hover:bg-black hover:text-white bg-white border-2 border-black rounded-lg transition-colors"
      >
        Copy
      </button>
      <pre
        ref={preRef}
        className="h-full overflow-auto p-6 text-sm font-mono leading-6 text-text-secondary"
      >
        <code>
          {lines.map((line, i) => {
            const lineHighlighted = line
              .replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/(&lt;\/?)([\w-]+)/g, '$1<span class="text-black font-bold">$2</span>')
              .replace(/([\w-]+)(=)/g, '<span class="text-neutral-500">$1</span>$2')
              .replace(/"([^"]*)"/g, '<span class="text-neutral-600">"$1"</span>');

            return (
              <div key={i} className="flex">
                <span className="inline-block w-12 text-right pr-6 text-neutral-300 select-none shrink-0">
                  {i + 1}
                </span>
                <span dangerouslySetInnerHTML={{ __html: lineHighlighted }} />
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
