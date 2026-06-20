import React, { useState } from "react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  category?: string; // "Candles" | "Bath Rituals" | "Aura Kits" | "Vastu Decor" | "Gift Boxes"
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = "",
  category = ""
}) => {
  const [error, setError] = useState(false);

  if (error || !src) {
    let backgroundClass = "from-blush/40 via-moon to-lavender/30";
    let textType = "Ritual Sourced";

    // Select specific pastel backgrounds for categories
    switch (category?.toLowerCase()) {
      case "candles":
        backgroundClass = "from-sandalwood/25 via-moon to-marigold-soft/20";
        textType = "Scent & Stillness";
        break;
      case "bath rituals":
        backgroundClass = "from-blush/35 via-moon to-lotus/25";
        textType = "Mineral Sea Soak";
        break;
      case "aura kits":
        backgroundClass = "from-lavender/30 via-moon to-sage/35";
        textType = "Aura Clear Mist";
        break;
      case "vastu decor":
        backgroundClass = "from-marigold-soft/20 via-moon to-sandalwood/25";
        textType = "Spatial Alignment";
        break;
      case "gift boxes":
        backgroundClass = "from-lotus/25 via-moon to-rose-gold/25";
        textType = "Bespoke Gift Box";
        break;
    }

    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br ${backgroundClass} border border-border/30 select-none overflow-hidden ${className}`}
      >
        {/* Subtle Background Sacred Geometry */}
        <div className="absolute inset-0 opacity-[0.12] flex items-center justify-center pointer-events-none">
          <svg viewBox="0 0 120 120" className="w-5/6 h-5/6 stroke-cacao" strokeWidth="0.4" fill="none">
            <circle cx="60" cy="60" r="55" />
            <circle cx="60" cy="60" r="35" strokeDasharray="3 3" />
            <circle cx="60" cy="60" r="15" />
            <path d="M60 5 V115 M5 60 H115" />
            {/* Moon phases outlines around circle */}
            <circle cx="60" cy="18" r="3" className="fill-cacao" />
            <circle cx="60" cy="102" r="3" className="fill-cacao" />
            <circle cx="18" cy="60" r="3" className="fill-cacao" />
            <circle cx="102" cy="60" r="3" className="fill-cacao" />
          </svg>
        </div>

        {/* Floating Rose Gold Sparkle Dots */}
        <div className="absolute inset-4 pointer-events-none">
          <span className="absolute top-[10%] left-[25%] w-1.5 h-1.5 rounded-full bg-rose-gold opacity-60 animate-ping" />
          <span className="absolute bottom-[20%] right-[30%] w-1 h-1 rounded-full bg-marigold-soft opacity-70" />
          <span className="absolute top-[40%] right-[15%] w-1.5 h-1.5 rounded-full bg-blush opacity-50" />
        </div>

        {/* The Premium Vector Silhouette */}
        <div className="relative z-10 w-24 h-24 mb-4 flex items-center justify-center">
          
          {category?.toLowerCase() === "candles" && (
            <svg viewBox="0 0 100 100" className="w-full h-full fill-none">
              {/* Candle Body */}
              <rect x="34" y="38" width="32" height="42" rx="4" className="stroke-cacao fill-white/60" strokeWidth="2.5" />
              {/* Scent Label */}
              <rect x="40" y="52" width="20" height="18" rx="1.5" className="stroke-sandalwood/60 fill-white" strokeWidth="1" />
              <line x1="44" y1="57" x2="56" y2="57" className="stroke-sacao/30" strokeWidth="0.5" />
              <line x1="44" y1="61" x2="56" y2="61" className="stroke-sacao/30" strokeWidth="0.5" />
              <line x1="46" y1="65" x2="54" y2="65" className="stroke-sacao/30" strokeWidth="0.5" />
              {/* Wick */}
              <line x1="50" y1="38" x2="50" y2="30" className="stroke-cacao" strokeWidth="2.5" />
              {/* Flame */}
              <path d="M50 30 C46 25 46 16 50 10 C54 16 54 25 50 30 Z" className="fill-marigold-soft stroke-rose-gold" strokeWidth="1" />
              {/* Smoke Line */}
              <path d="M50 10 Q45 5 53 0" className="stroke-cacao/40 smoke-line-animated" strokeWidth="1.5" />
            </svg>
          )}

          {category?.toLowerCase() === "bath rituals" && (
            <svg viewBox="0 0 100 100" className="w-full h-full fill-none">
              {/* Jar Body */}
              <path d="M30 40 C30 35 34 32 38 32 H62 C66 32 70 35 70 40 V74 C70 80 66 84 62 84 H38 C34 84 30 80 30 74 Z" className="stroke-cacao fill-white/50" strokeWidth="2.5" />
              {/* Cork Stopper */}
              <path d="M42 32 V26 H58 V32 Z" className="stroke-cacao fill-sandalwood" strokeWidth="2" />
              {/* Mineral salt level details inside */}
              <path d="M32 50 C40 48 50 52 58 50 C62 49 66 51 68 51 V82 H32 Z" className="fill-blush/30 stroke-none" />
              <circle cx="40" cy="62" r="1.5" className="fill-lotus" />
              <circle cx="58" cy="66" r="1.5" className="fill-lotus" />
              <circle cx="48" cy="72" r="1.5" className="fill-lotus" />
              <circle cx="36" cy="74" r="1.5" className="fill-lotus" />
              <circle cx="62" cy="58" r="1.5" className="fill-lotus" />
              {/* Sparkle */}
              <path d="M50 15 L52 18 L55 20 L52 22 L50 25 L48 22 L45 20 L48 18 Z" className="fill-rose-gold" />
            </svg>
          )}

          {category?.toLowerCase() === "aura-kits" || category?.toLowerCase() === "aura kits" && (
            <svg viewBox="0 0 100 100" className="w-full h-full fill-none">
              {/* Spray Bottle Body */}
              <rect x="36" y="44" width="28" height="38" rx="5" className="stroke-cacao fill-white/60" strokeWidth="2.5" />
              {/* Pump mechanism */}
              <path d="M44 44 V34 H56 V44" className="stroke-cacao" strokeWidth="2.5" />
              <path d="M40 34 H60 V30 H54 V25 H46 V30 H40 Z" className="stroke-cacao fill-rose-gold" strokeWidth="2" />
              {/* Aura Spray Cloud */}
              <path d="M30 20 C24 16 15 22 20 28 C16 34 22 40 28 36 C34 40 42 34 38 28 C42 22 36 16 30 20 Z" className="fill-lavender/30 stroke-lavender/40 animate-pulse" strokeWidth="1" />
              <circle cx="28" cy="28" r="1" className="fill-rose-gold" />
              <circle cx="22" cy="24" r="1" className="fill-rose-gold" />
              <circle cx="34" cy="22" r="1.5" className="fill-rose-gold" />
              {/* Liquid level */}
              <rect x="38" y="58" width="24" height="22" rx="2" className="fill-lavender/20 stroke-none" />
            </svg>
          )}

          {category?.toLowerCase() === "vastu decor" || category?.toLowerCase() === "vastu-decor" && (
            <svg viewBox="0 0 100 100" className="w-full h-full fill-none">
              {/* Lotus Base */}
              <path d="M50 78 C35 75 25 65 30 52 C35 38 50 32 50 32 C50 32 65 38 70 52 C75 65 65 75 50 78 Z" className="stroke-cacao fill-white/60" strokeWidth="2.5" />
              <path d="M50 78 C44 75 39 70 41 60 C43 50 50 40 50 40 C50 40 57 50 59 60 C61 70 56 75 50 78 Z" className="stroke-sandalwood" strokeWidth="1.5" />
              {/* Hanging Bell */}
              <path d="M50 32 V12 M42 12 H58" className="stroke-cacao" strokeWidth="2.5" />
              <path d="M40 50 C40 42 44 40 50 40 C56 40 60 42 60 50 C60 50 62 56 50 58 C38 56 40 50 40 50 Z" className="stroke-cacao fill-rose-gold" strokeWidth="2" strokeLinejoin="round" />
              {/* Bell Clapper */}
              <circle cx="50" cy="62" r="2.5" className="fill-cacao" />
              {/* Sound resonance lines */}
              <path d="M35 52 A 15 15 0 0 0 35 44" className="stroke-rose-gold/70 animate-ping" strokeWidth="1.5" />
              <path d="M65 44 A 15 15 0 0 1 65 52" className="stroke-rose-gold/70 animate-ping" strokeWidth="1.5" />
            </svg>
          )}

          {(!category || category.toLowerCase() === "gift boxes" || (category.toLowerCase() !== "candles" && category.toLowerCase() !== "bath rituals" && category.toLowerCase() !== "aura kits" && category.toLowerCase() !== "aura-kits" && category.toLowerCase() !== "vastu decor" && category.toLowerCase() !== "vastu-decor")) && (
            <svg viewBox="0 0 100 100" className="w-full h-full fill-none">
              {/* Gift Box Base */}
              <rect x="32" y="40" width="36" height="36" rx="3" className="stroke-cacao fill-white/60" strokeWidth="2.5" />
              {/* Gift Box Lid */}
              <rect x="29" y="32" width="42" height="10" rx="1.5" className="stroke-cacao fill-white" strokeWidth="2.5" />
              {/* Ribbon Tie */}
              <line x1="50" y1="32" x2="50" y2="76" className="stroke-rose-gold" strokeWidth="2.5" />
              <line x1="32" y1="58" x2="68" y2="58" className="stroke-rose-gold" strokeWidth="2.5" />
              {/* Ribbon Bow Loops */}
              <path d="M50 32 C45 24 35 26 42 32 C49 38 50 32 50 32 Z" className="stroke-rose-gold fill-rose-gold/10" strokeWidth="2" />
              <path d="M50 32 C55 24 65 26 58 32 C51 38 50 32 50 32 Z" className="stroke-rose-gold fill-rose-gold/10" strokeWidth="2" />
            </svg>
          )}

        </div>

        {/* Text descriptions */}
        <div className="relative z-10 flex flex-col items-center gap-1.5 text-center px-6">
          <span className="font-heading text-xl font-medium tracking-wide text-cacao">
            {alt}
          </span>
          <div className="h-px w-8 bg-rose-gold/30 my-1" />
          <span className="font-body text-[10px] uppercase tracking-widest text-cacao/40 font-bold">
            {textType}
          </span>
        </div>

        {/* Outer Elegant Rose-Gold Line Border */}
        <div className="absolute inset-4 border border-rose-gold/15 rounded-[2rem] pointer-events-none" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setError(true)}
      className={`${className}`}
      loading="lazy"
    />
  );
};
