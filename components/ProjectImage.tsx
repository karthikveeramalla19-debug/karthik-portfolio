"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";

export default function ProjectImage({ src, label }: { src: string; label: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-ink-border bg-ink-900/40 px-3 text-center">
        <ImageIcon size={18} className="text-fog-600" />
        <span className="text-[11px] text-fog-600 leading-snug">{label}</span>
      </div>
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src}
      alt={label}
      onError={() => setFailed(true)}
      className="aspect-video w-full rounded-xl border border-ink-border object-cover"
    />
  );
}
