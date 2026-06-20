import React from "react";
import { PageTransition } from "../components/PageTransition";
import { NewsletterCTA } from "../components/NewsletterCTA";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { imageAssets } from "../data/imageAssets";
import { Sparkles, Heart, Leaf } from "lucide-react";

export const About: React.FC = () => {
  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 py-16 text-left">
        
        {/* Editorial Hero Block */}
        <div className="max-w-3xl mb-20 flex flex-col gap-4">
          <span className="text-xs uppercase font-bold tracking-widest text-rose-gold">
            Our Origin Story
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl text-cacao leading-tight tracking-tight font-medium">
            A modern ritual house for <span className="glow-text-gold italic font-semibold">luminous</span> living.
          </h1>
          <p className="font-body text-base sm:text-lg text-cacao/75 leading-relaxed mt-4">
            Vibing Mantra was created to make everyday rituals feel beautiful, accessible, and deeply personal — through candles, bath blends, aura kits, and home decor designed for calm spaces and intentional living.
          </p>
        </div>

        {/* Core Narrative Split Section */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Left Column: Sanctuary Illustration */}
          <div className="lg:col-span-5 relative aspect-[4/5] rounded-[3.5rem] overflow-hidden border border-white shadow-sm group">
            <ImageWithFallback
              src={imageAssets.lifestyle.aboutSanctuary}
              alt="Luminous Sanctuary"
              category="Vastu Decor"
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
            />
            {/* Overlay details */}
            <div className="absolute inset-0 bg-gradient-to-t from-cacao/30 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-4 border border-white/20 rounded-[2.6rem] pointer-events-none" />
            
            <div className="absolute bottom-6 left-6 right-6 text-center">
              <p className="text-[10px] text-cacao/80 font-bold bg-white/95 rounded-full py-1.5 px-4 backdrop-blur inline-block shadow-sm">
                ✨ Formulated for slow, intentional self-care
              </p>
            </div>
          </div>

          {/* Right Column: Narrative Detail */}
          <div className="lg:col-span-7 flex flex-col gap-6 font-body text-sm leading-relaxed text-cacao/80">
            <h2 className="font-heading text-3xl font-semibold text-cacao leading-tight mb-2">
              Modern Self-Care, Anchored in Ancient Indian Roots.
            </h2>
            
            <p>
              In our hyper-connected, digital-first world, we often lose contact with physical, grounding experiences. Our homes have become active workspaces, and our spaces for quiet rest have contracted. Vibing Mantra was born out of a desire to reclaim the sacred boundary of the home.
            </p>
            
            <p>
              Drawing inspiration from deep Indian spiritual heritage, we utilize Vastu layout guidelines, pure soy wax blends, Himalayan botanical salts, and traditional brassware metallurgy to design premium tools for home space cleansing.
            </p>

            <p>
              Rather than generic astrology checklists or noisy graphics, we prioritize a visual language of <strong>mystical minimalism</strong> — warm sand tones, clean lines, and curated aromatic formulations that fit harmoniously into modern, elegant lifestyles.
            </p>

            <div className="bg-white border border-border/80 rounded-2xl p-5 text-xs text-cacao/65 mt-2 shadow-sm leading-relaxed">
              <span className="font-bold text-cacao block mb-1">Our Formulation Vow:</span>
              We completely reject cheap synthetic wax paraffin and artificial heavy colorants. All scented products are made of biodegradable soy wax and organic essential oils safe for breathing and atmospheric release.
            </div>
          </div>

        </div>

        {/* Sourcing & Senses Grid (Philosophy) */}
        <div className="border-t border-border/40 pt-20 mb-24">
          <div className="text-left mb-16 flex flex-col gap-2">
            <span className="text-xs uppercase font-bold tracking-widest text-rose-gold">
              Brand Pillars
            </span>
            <h2 className="font-heading text-3xl font-semibold text-cacao">
              Our core ritual philosophies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-ivory border border-border/80 rounded-[2rem] p-8 shadow-sm flex flex-col gap-4 text-left">
              <div className="p-3.5 bg-rose-gold/15 text-rose-gold rounded-full w-fit">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-cacao">
                1. Organic Materials
              </h3>
              <p className="text-xs text-cacao/70 leading-relaxed font-body">
                We use sustainable soy wax, chemical-free Dead Sea and Himalayan salts, organic petals, and Peruvian Palo Santo collected solely from naturally fallen forest limbs.
              </p>
            </div>

            <div className="bg-ivory border border-border/80 rounded-[2rem] p-8 shadow-sm flex flex-col gap-4 text-left">
              <div className="p-3.5 bg-marigold/15 text-marigold rounded-full w-fit">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-cacao">
                2. Intention & Alignment
              </h3>
              <p className="text-xs text-cacao/70 leading-relaxed font-body">
                We reject guaranteed fortunes or cheap medical claims. Our collections focus entirely on sensory triggers — using sound, light, and aroma to clear mental noise.
              </p>
            </div>

            <div className="bg-ivory border border-border/80 rounded-[2rem] p-8 shadow-sm flex flex-col gap-4 text-left">
              <div className="p-3.5 bg-lotus/15 text-lotus rounded-full w-fit">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-cacao">
                3. Artisanal Dignity
              </h3>
              <p className="text-xs text-cacao/70 leading-relaxed font-body">
                All solid brass peacocks, handcrafted wellness showpieces, and calligraphied guide cards are cast, sculpted, and penned by traditional Indian artisan guilds, supporting localized craft legacies.
              </p>
            </div>

          </div>
        </div>

        {/* Founder Note Section */}
        <div className="bg-gradient-to-br from-moon via-sand to-lotus/10 rounded-[3rem] p-8 md:p-14 border border-white mb-24 flex flex-col md:flex-row gap-10 items-center">
          
          <div className="w-28 h-28 rounded-full bg-rose-gold flex items-center justify-center text-white font-heading text-4xl font-bold shadow shrink-0 select-none">
            VM
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-[10px] uppercase font-bold tracking-widest text-rose-gold">
              A note from the sanctuary
            </span>
            <h3 className="font-heading text-2xl font-semibold text-cacao leading-snug">
              “Rituals are not chores; they are slow pauses that tell your nervous system: you are safe, you are home, you are complete.”
            </h3>
            <div className="mt-2 text-xs text-cacao/60 font-body">
              <strong>Vandana M.</strong>, Founder, Vibing Mantra
            </div>
          </div>

        </div>

      </div>

      {/* Newsletter */}
      <NewsletterCTA />
    </PageTransition>
  );
};
