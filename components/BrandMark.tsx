import { Sparkles } from "lucide-react";

export function BrandMark() {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="Steph's Glowing Cleans home">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-blossom-400 to-blossom-200 text-white shadow-glow">
        <Sparkles className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-xl font-bold text-ink">
          Steph&apos;s
        </span>
        <span className="block text-xs font-bold uppercase tracking-[0.2em] text-blossom-500">
          Glowing Cleans
        </span>
      </span>
    </a>
  );
}
