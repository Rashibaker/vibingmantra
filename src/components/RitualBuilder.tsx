import React, { useState } from "react";
import { Sparkles, Check, Flame, Droplets, Award } from "lucide-react";
import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

interface IntentionPreset {
  name: string;
  badge: string;
  candle: string;
  bathSalt: string;
  potion: string;
  crystal: string;
  card: string;
  price: number;
  description: string;
  colorClass: string;
}

const presets: Record<string, IntentionPreset> = {
  Calm: {
    name: "Sandalwood Tranquility Box",
    badge: "Calm & Sleep Focus",
    candle: "Moonlit Sandalwood Candle (220g)",
    bathSalt: "Himalayan Calm Bath Soak (400g)",
    potion: "Aura Glow Essential Mist (50ml)",
    crystal: "Raw Amethyst Cluster",
    card: "Releasing Tension Guide Card",
    price: 1899,
    description: "Carefully calibrated with lavender, sandalwood, and amethyst to untangle nerves, relieve daily worry, and prepare a calm temple for deep, peaceful sleep.",
    colorClass: "bg-lavender/40 text-cacao hover:bg-lavender/60"
  },
  Love: {
    name: "Heart Awakening Ritual Box",
    badge: "Self-Love & Compassion",
    candle: "Moonlit Sandalwood Candle (220g)",
    bathSalt: "Rose Quartz Bath Salt Jar (350g)",
    potion: "Aura Glow Essential Mist (50ml)",
    crystal: "Raw Charge-Infused Rose Quartz",
    card: "Heart Opening Mantra Parchment",
    price: 1799,
    description: "A rose quartz, damask rose, and sandalwood infusion created to open creative blocks, heal negative self-talk, and surround you in warm compassionate vibrations.",
    colorClass: "bg-lotus/40 text-cacao hover:bg-lotus/60"
  },
  Protection: {
    name: "Boundary & Shielding Ritual Box",
    badge: "Energy Cleansing & Shield",
    candle: "Moonlit Sandalwood Candle (220g)",
    bathSalt: "Himalayan Calm Bath Soak (400g)",
    potion: "Aura Glow Essential Mist (50ml)",
    crystal: "Rough Black Tourmaline",
    card: "Shielding Mantra Ritual Card",
    price: 1999,
    description: "Reclaim your boundaries. Combines volcanic minerals, grounding tourmaline, and white sage to cleanse stress and shield your space from heavy ambient frequencies.",
    colorClass: "bg-clay/35 text-ivory hover:bg-clay/50"
  },
  Abundance: {
    name: "Prosperity & Manifestation Box",
    badge: "Abundance & Abounding Joy",
    candle: "Abundance Soy Candle (300g)",
    bathSalt: "Rose Quartz Bath Salt Jar (350g)",
    potion: "Aura Glow Essential Mist (50ml)",
    crystal: "Polished Green Aventurine manifest stone",
    card: "Gold-ink Intention Manifest Card",
    price: 2199,
    description: "Invite continuous growth, auspicious opportunities, and aligned fortune into your workspace and entryway using green aventurine, patchouli, and cedarwood.",
    colorClass: "bg-marigold/30 text-cacao hover:bg-marigold/45"
  },
  Focus: {
    name: "Sacred Workspace Focus Box",
    badge: "Mental Clarity & Awareness",
    candle: "Moonlit Sandalwood Candle (220g)",
    bathSalt: "Himalayan Calm Bath Soak (400g)",
    potion: "Aura Glow Essential Mist (50ml)",
    crystal: "Raw Clear Quartz crystal point",
    card: "Daily Focus Alignment Booklet",
    price: 1849,
    description: "Enhance creative flow, anchor ambient energy, and support hours of deep reading or strategic study with cold-pressed sesame oil notes and clean quartz.",
    colorClass: "bg-sage/40 text-cacao hover:bg-sage/60"
  },
  Cleansing: {
    name: "Atmospheric Reset Ritual Box",
    badge: "Pure Space & Aura Purge",
    candle: "Moonlit Sandalwood Candle (220g)",
    bathSalt: "Himalayan Calm Bath Soak (400g)",
    potion: "Aura Glow Essential Mist (50ml)",
    crystal: "Raw Selenite cleansing wand",
    card: "Step-by-step Smudge Guide booklet",
    price: 1949,
    description: "Refresh stagnant, heavy air in doorways and bedroom corners. Combines cleansing sage mist, high chimes, and Peruvian holy wood.",
    colorClass: "bg-moon/60 text-cacao hover:bg-moon/80"
  }
};

export const RitualBuilder: React.FC = () => {
  const { addItem } = useCart();
  const [selectedIntention, setSelectedIntention] = useState<string>("Calm");
  const activePreset = presets[selectedIntention];

  const handleAddBundleToCart = () => {
    // Generate a temporary mock product that matches the bundle to add it to the cart
    const bundleProduct = {
      id: `ritual-bundle-${selectedIntention.toLowerCase()}`,
      slug: `ritual-bundle-${selectedIntention.toLowerCase()}`,
      name: `Custom ${selectedIntention} Ritual Box`,
      category: "Gift Boxes",
      price: activePreset.price,
      rating: 5.0,
      badge: "Intention Bundle",
      intention: [selectedIntention],
      description: activePreset.description,
      images: ["/images/vibing-mantra/products/abundance-candle-ritual-box-1.jpg"],
      includes: [
        activePreset.candle,
        activePreset.bathSalt,
        activePreset.potion,
        activePreset.crystal,
        activePreset.card
      ],
      howToUse: [
        "Light the candle to set the ambient warmth.",
        "Draw your crystal and lay it near your journaling layout.",
        "Add the mineral salts to a hot water bath and soak consciously.",
        "Mist the potion mist around your crown chakra while breathing deeply."
      ]
    };

    addItem(bundleProduct, 1);
  };

  const intentions = Object.keys(presets);

  return (
    <div className="grid lg:grid-cols-12 gap-12 items-center">
      
      {/* Left Column: Intention Selection */}
      <div className="lg:col-span-6 flex flex-col items-start text-left">
        <span className="text-xs uppercase font-bold tracking-widest text-rose-gold block mb-2">
          Interactive Ritual Planner
        </span>
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-cacao leading-tight mb-4">
          Build your ritual kit by intention.
        </h2>
        <p className="font-body text-base text-cacao/70 mb-8 leading-relaxed max-w-lg">
          Choose your active energy mood today — we will select a custom-blended suite of candles, bath salts, aura potions, and crystals designed to align your space.
        </p>

        {/* Intention Pills */}
        <div className="flex flex-wrap gap-3 mb-8">
          {intentions.map((intent) => {
            const isActive = selectedIntention === intent;
            return (
              <button
                key={intent}
                onClick={() => setSelectedIntention(intent)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-all duration-300 border ${
                  isActive
                    ? "bg-cacao border-cacao text-ivory scale-105 shadow-md"
                    : "border-border bg-white text-cacao/70 hover:border-sandalwood hover:text-cacao"
                }`}
              >
                {intent}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleAddBundleToCart}
          className="rounded-full bg-cacao text-ivory px-8 py-4 font-semibold hover:bg-clay hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_16px_40px_rgba(70,45,30,0.15)] flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-marigold" />
          Add Suggested {selectedIntention} Kit • ₹{activePreset.price}
        </button>
      </div>

      {/* Right Column: Custom Glass Box Card */}
      <div className="lg:col-span-6">
        <div className="relative rounded-[3rem] bg-gradient-to-br from-cacao/90 via-clay to-cacao/95 text-ivory p-8 md:p-10 shadow-[0_30px_90px_rgba(40,24,14,0.3)] border border-white/10 overflow-hidden">
          
          {/* Accent Glow circle inside */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-rose-gold/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-marigold/15 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col h-full justify-between gap-6">
            
            {/* Header detail */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-[10px] uppercase font-bold tracking-widest text-rose-gold animate-pulse">
                {activePreset.badge}
              </span>
              <span className="font-heading text-2xl font-bold">
                ₹{activePreset.price}
              </span>
            </div>

            {/* Main title & description */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIntention}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-3 text-left"
              >
                <h3 className="font-heading text-3xl font-semibold leading-tight text-white">
                  {activePreset.name}
                </h3>
                <p className="text-xs text-sand/80 leading-relaxed font-body">
                  {activePreset.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Suggested box list of components */}
            <div className="flex flex-col gap-3 my-2 text-left">
              <span className="text-[10px] uppercase font-bold tracking-widest text-sand/40">
                Inside the box
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 text-xs text-sand/90">
                  <div className="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-marigold">
                    <Flame className="w-3.5 h-3.5 fill-marigold/20" />
                  </div>
                  <span className="line-clamp-1">{activePreset.candle}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-sand/90">
                  <div className="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-lotus">
                    <Droplets className="w-3.5 h-3.5" />
                  </div>
                  <span className="line-clamp-1">{activePreset.bathSalt}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-sand/90">
                  <div className="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-lavender">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span className="line-clamp-1">{activePreset.potion}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-sand/90">
                  <div className="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-rose-gold">
                    <Award className="w-3.5 h-3.5" />
                  </div>
                  <span className="line-clamp-1">{activePreset.crystal}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-rose-gold font-semibold mt-2 bg-white/5 border border-white/5 rounded-xl p-2.5">
                <Check className="w-4 h-4" />
                <span>Includes copper manifesting gel pen & foil mantra card</span>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};
