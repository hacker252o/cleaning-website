"use client";

import { useState } from "react";

const fallback =
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=85";

export function HeroImage() {
  const [src, setSrc] = useState("/IMG_2156.jpg");

  return (
    <img
      src={src}
      onError={() => setSrc(fallback)}
      alt="Professional cleaner preparing a spotless Brisbane home"
      className="h-full min-h-[420px] w-full object-cover"
    />
  );
}
