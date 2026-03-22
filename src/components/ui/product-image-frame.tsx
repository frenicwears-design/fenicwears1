"use client";

import Image from "next/image";
import { useState } from "react";

type ProductImageFrameProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  roundedClassName?: string;
  imageClassName?: string;
};

export function ProductImageFrame({
  src,
  alt,
  sizes,
  priority = false,
  roundedClassName = "rounded-[1.35rem]",
  imageClassName = "",
}: ProductImageFrameProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden border border-white/8 bg-[#0D0D0D] ${roundedClassName}`}
    >
      {!loaded ? (
        <div className="absolute inset-0 animate-pulse bg-[linear-gradient(90deg,rgba(255,255,255,0.04),rgba(255,255,255,0.08),rgba(255,255,255,0.04))]" />
      ) : null}
      <div className="relative aspect-[0.78] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-contain p-3 sm:p-4 ${imageClassName}`}
          onLoad={() => setLoaded(true)}
        />
      </div>
    </div>
  );
}
