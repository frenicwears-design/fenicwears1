"use client";

import { useRef, useState } from "react";
import { ProductImageFrame } from "@/components/ui/product-image-frame";

type ProductGalleryProps = {
  name: string;
  images: string[];
};

export function ProductGallery({ name, images }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = () => {
    if (!trackRef.current) {
      return;
    }

    const index = Math.round(
      trackRef.current.scrollLeft / trackRef.current.clientWidth,
    );
    setActiveIndex(index);
  };

  return (
    <div className="space-y-3">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, index) => (
          <div key={image} className="w-full shrink-0 snap-center">
            <ProductImageFrame
              src={image}
              alt={`${name} view ${index + 1}`}
              sizes="100vw"
              priority={index === 0}
              roundedClassName="rounded-[1.75rem]"
              imageClassName="p-4 sm:p-6"
            />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-2">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            aria-label={`View image ${index + 1}`}
            onClick={() => {
              if (!trackRef.current) {
                return;
              }

              trackRef.current.scrollTo({
                left: trackRef.current.clientWidth * index,
                behavior: "smooth",
              });
              setActiveIndex(index);
            }}
            className={`h-2 rounded-full transition ${
              index === activeIndex ? "w-6 bg-[#FF2E2E]" : "w-2 bg-white/22"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
