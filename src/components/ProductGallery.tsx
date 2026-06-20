import React, { useState } from "react";
import { ImageWithFallback } from "./ImageWithFallback";

interface ProductGalleryProps {
  images: string[];
  name: string;
  category: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  name,
  category
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // If no images provided, fall back to empty list but safeguard
  const imageList = images && images.length > 0 ? images : [""];

  return (
    <div className="flex flex-col gap-4">
      
      {/* Main Image Frame */}
      <div className="aspect-[4/5] bg-gradient-to-br from-moon via-sand to-lotus/20 rounded-[2.5rem] overflow-hidden border border-border/80 shadow-sm relative group">
        <ImageWithFallback
          src={imageList[activeIndex]}
          alt={`${name} view ${activeIndex + 1}`}
          category={category}
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
        />
        {/* Decorative inner line */}
        <div className="absolute inset-4 border border-rose-gold/15 rounded-[1.8rem] pointer-events-none" />
      </div>

      {/* Thumbnails row (only if more than 1 image is present) */}
      {imageList.length > 1 && (
        <div className="flex items-center gap-3 mt-1 justify-center sm:justify-start">
          {imageList.map((img, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-20 aspect-[4/5] rounded-xl overflow-hidden border transition-all duration-300 ${
                  isActive
                    ? "border-rose-gold ring-1 ring-rose-gold scale-105 shadow-sm"
                    : "border-border/60 hover:border-sandalwood bg-white"
                }`}
                aria-label={`View image ${index + 1}`}
              >
                <ImageWithFallback
                  src={img}
                  alt={`${name} thumbnail ${index + 1}`}
                  category={category}
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                />
              </button>
            );
          })}
        </div>
      )}

    </div>
  );
};
