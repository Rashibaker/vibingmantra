import React, { useState } from "react";
import { PageTransition } from "../components/PageTransition";
import { 
  Sparkles, 
  Heart, 
  Layers, 
  Wind, 
  Shield, 
  Info, 
  Sliders, 
  Eye, 
  Printer, 
  RefreshCw,
  Image as ImageIcon
} from "lucide-react";
import { motion } from "framer-motion";
import tattooIdea from "../assets/tattoo-idea.png";

interface MeaningElement {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  chakra: string;
  lore: string;
  benefits: string[];
}

export const SpiritualTattoo: React.FC = () => {
  // Customizer States
  const [accentColor, setAccentColor] = useState<"red" | "gold" | "blue">("red");
  const [renderMode, setRenderMode] = useState<"metallic" | "stencil">("metallic");
  const [previewPlacement, setPreviewPlacement] = useState<"card" | "skin">("card");
  const [canvasBg, setCanvasBg] = useState<"cream" | "parchment" | "sand" | "mist">("cream");
  const [showReference, setShowReference] = useState<boolean>(false);
  
  // Interactive Hover Syncing
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Accent Hex Maps
  const accentColors = {
    red: {
      primary: "#e53e3e",
      secondary: "#9b2c2c",
      glow: "rgba(229, 62, 62, 0.4)",
      label: "Ruby Red (Shakti Energy)"
    },
    gold: {
      primary: "#d69e2e",
      secondary: "#975a16",
      glow: "rgba(214, 158, 46, 0.4)",
      label: "Solar Gold (Cosmic Light)"
    },
    blue: {
      primary: "#3182ce",
      secondary: "#22543d",
      glow: "rgba(49, 130, 206, 0.4)",
      label: "Aura Blue (Divine Flow)"
    }
  };

  // Canvas BG Class Mapping
  const canvasBgClasses = {
    cream: "bg-[#FDFCF7] border-[#EAE3D2]",
    parchment: "bg-[#F4EFE3] border-[#DCD3BE] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]",
    sand: "bg-[#EFE8DC] border-[#D4CBB6]",
    mist: "bg-[#EAECE6] border-[#D2D5CD]"
  };

  // Spiritual Meaning Data
  const elementsData: MeaningElement[] = [
    {
      id: "trishul",
      title: "Trishul & Shakti Spikes",
      subtitle: "Divine Protection & Willpower",
      icon: <Shield className="w-5 h-5" />,
      chakra: "Sahasrara (Crown) & Ajna (Third Eye)",
      lore: "The top diamond-shaped crown tip (Trishul) represents the three primordial forces: creation, preservation, and transformation. Flanked by sharp crystal spikes, it symbolizes ascending Shakti energy (divine feminine force) that serves as a protective spiritual armor, cutting through ego and illusion.",
      benefits: ["Dispels negative energies", "Ignites inner strength and willpower", "Sharpened mental focus"]
    },
    {
      id: "om",
      title: "OM Symbol",
      subtitle: "Primordial Sound & Absolute Reality",
      icon: <Sparkles className="w-5 h-5" />,
      chakra: "Ajna (Third Eye Chakra)",
      lore: "Beautifully integrated in a polished silver metallic finish, the OM symbol is the primordial sound vibration of the universe. It marks the transition from worldly consciousness to divine alignment, harmonizing the body, mind, and spirit into a singular meditative resonance.",
      benefits: ["Restores high vibrational frequency", "Induces deep state of inner peace", "Aligns individual consciousness with the absolute"]
    },
    {
      id: "spiral",
      title: "Spiral & Flow",
      subtitle: "Kundalini Ascension & Prana Flow",
      icon: <Wind className="w-5 h-5" />,
      chakra: "Anahata (Heart) to Sahasrara (Crown)",
      lore: "The intricate metallic silver swirls and flowing loops illustrate the serpentine path of Kundalini energy uncoiling. It maps the dynamic balance of Ida and Pingala (lunar and solar currents) as they spiral upwards, indicating grace, continuous spiritual growth, and adaptability.",
      benefits: ["Promotes energetic flexibility", "Balances masculine & feminine energies", "Facilitates fluid life transitions"]
    },
    {
      id: "lotus",
      title: "Lotus Flower",
      subtitle: "Purity, Resurrection & Blooming Soul",
      icon: <Layers className="w-5 h-5" />,
      chakra: "Anahata (Heart Chakra)",
      lore: "The absolute centerpiece is a multi-layered, 3D-embossed lotus flower in contrasting silver and charcoal tones. Rooted in mud but blooming pristine in the air, it represents resilience, spiritual rebirth, and the ultimate unfoldment of consciousness.",
      benefits: ["Cultivates emotional purity", "Symbols triumph over life challenges", "Awakening of true self-knowledge"]
    },
    {
      id: "feather",
      title: "Peacock Feather",
      subtitle: "Vigilance, Transmutation & Beauty",
      icon: <Eye className="w-5 h-5" />,
      chakra: "Vishuddha (Throat) & Ajna (Third Eye)",
      lore: "Falling symmetrically below the lotus is a deep charcoal peacock feather, decorated with a metallic reflective eye pattern. It represents protection, spiritual vision, and the ability to consume emotional poisons (venom) and transmute them into beautiful feathers.",
      benefits: ["Shields against negative psychic energy", "Enhances creative self-expression", "Inspires renewal and self-confidence"]
    },
    {
      id: "heart",
      title: "Heart (Inner Core)",
      subtitle: "Sacred Seat of Unconditional Love",
      icon: <Heart className="w-5 h-5" />,
      chakra: "Anahata (Heart Chakra)",
      lore: "Anchoring the entire peacock feather at the absolute bottom center is a glowing heart, rendered in the customized accent tone. This represents the Jivatman (the individual soul core), signifying that all cosmic wisdom and energy flow must ultimately serve love, compassion, and emotional grounding.",
      benefits: ["Heals core emotional blockages", "Cultivates unconditional self-love", "Roots spiritual energy in empathy"]
    },
    {
      id: "dots",
      title: "Dots & Balance",
      subtitle: "Cosmic Alignment & Perfect Equilibrium",
      icon: <Info className="w-5 h-5" />,
      chakra: "Muladhara (Root) & Cosmic Axis",
      lore: "The descending vertical dotted alignments and concentric orbital paths act as grounding anchors. They establish symmetry and alignment, representing the balance between the micro-cosmic self and macro-cosmic universe.",
      benefits: ["Provides psychic grounding", "Fosters mindfulness and presence", "Maintains spiritual centering"]
    }
  ];

  // Helper function to check if active/hovered
  const isHighlighted = (id: string) => {
    return hoveredId === id || selectedId === id;
  };

  const handleDownloadStencil = () => {
    // Generate a basic print window containing the SVG in clean black outline for stencil use
    const svgElement = document.getElementById("spiritual-tattoo-svg");
    if (!svgElement) return;

    // Create a temporary window
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    // Clone the SVG, change colors to black & white lineart
    const svgClone = svgElement.cloneNode(true) as SVGElement;
    svgClone.setAttribute("width", "600");
    svgClone.setAttribute("height", "1400");
    
    // Inject print-friendly styling
    printWindow.document.write(`
      <html>
        <head>
          <title>Vibing Mantra - Spiritual Tattoo Stencil</title>
          <style>
            body {
              background-color: white;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              font-family: 'Courier New', Courier, monospace;
              padding: 40px;
              color: black;
            }
            .stencil-title {
              margin-bottom: 20px;
              font-size: 24px;
              font-weight: bold;
              text-transform: uppercase;
              letter-spacing: 2px;
            }
            .stencil-desc {
              margin-bottom: 40px;
              max-width: 500px;
              text-align: center;
              font-size: 12px;
              color: #555;
            }
            /* Force outlines for stencil */
            svg path, svg circle, svg line {
              stroke: black !important;
              stroke-width: 1.5px !important;
              fill: none !important;
              filter: none !important;
            }
            .print-btn {
              margin-top: 30px;
              padding: 10px 24px;
              background: black;
              color: white;
              border: none;
              cursor: pointer;
              font-weight: bold;
              text-transform: uppercase;
              border-radius: 4px;
            }
            @media print {
              .print-btn { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="stencil-title">Spiritual Tattoo Stencil</div>
          <div class="stencil-desc">Provide this clean line-art outline to your tattoo artist. It represents the exact dimensions and curves of the symmetrical ornamental design.</div>
          <div>
            ${svgClone.outerHTML}
          </div>
          <button class="print-btn" onclick="window.print()">Print Stencil</button>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 text-left">
        
        {/* Editorial Title Header */}
        <div className="max-w-3xl mb-16 flex flex-col gap-3">
          <span className="text-xs uppercase font-bold tracking-widest text-rose-gold">
            Vibing Mantra Esoteric Art
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-cacao font-medium">
            Interactive Tattoo Blueprint
          </h1>
          <p className="font-body text-base text-cacao/70 leading-relaxed max-w-2xl">
            Explore a symmetrical, vertically aligned spiritual ornament designed with sacred geometry. Click or hover on elements of the design to discover their Vedic meanings, chakras, and spiritual benefits.
          </p>
          <div className="luxury-divider-line mt-4"></div>
        </div>

        {/* 2-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Art Canvas Container */}
          <div className={`${showReference ? "lg:col-span-8" : "lg:col-span-7"} flex flex-col gap-6 transition-all duration-500`}>
            
            {/* Customizer controls bar */}
            <div className="bg-white/80 backdrop-blur-md border border-border/50 rounded-3xl p-5 shadow-sm flex flex-wrap gap-6 items-center justify-between">
              
              <div className="flex items-center gap-2 text-cacao font-semibold text-sm">
                <Sliders className="w-4 h-4 text-rose-gold" />
                <span>Customize Art View</span>
              </div>

              {/* Control Group Options */}
              <div className="flex flex-wrap gap-4 items-center">
                
                {/* Accent Color */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-cacao/50">Accent</span>
                  <div className="flex gap-1.5">
                    {(["red", "gold", "blue"] as const).map((color) => (
                      <button
                        key={color}
                        onClick={() => setAccentColor(color)}
                        className={`w-5 h-5 rounded-full border transition-all ${
                          accentColor === color 
                            ? "ring-2 ring-offset-2 ring-cacao scale-110" 
                            : "opacity-75 hover:opacity-100"
                        }`}
                        style={{
                          backgroundColor: color === "red" ? "#e53e3e" : color === "gold" ? "#d69e2e" : "#3182ce"
                        }}
                        title={accentColors[color].label}
                      />
                    ))}
                  </div>
                </div>

                {/* Render Mode */}
                <div className="flex items-center bg-ivory rounded-full p-1 border border-border/40 text-[11px] font-bold">
                  <button
                    onClick={() => setRenderMode("metallic")}
                    className={`px-3 py-1.5 rounded-full transition-all ${
                      renderMode === "metallic" 
                        ? "bg-cacao text-ivory shadow-sm" 
                        : "text-cacao/60 hover:text-cacao"
                    }`}
                  >
                    3D Metal
                  </button>
                  <button
                    onClick={() => setRenderMode("stencil")}
                    className={`px-3 py-1.5 rounded-full transition-all ${
                      renderMode === "stencil" 
                        ? "bg-cacao text-ivory shadow-sm" 
                        : "text-cacao/60 hover:text-cacao"
                    }`}
                  >
                    Stencil
                  </button>
                </div>

                {/* Canvas Background (Only visible in metallic mode) */}
                {renderMode === "metallic" && (
                  <div className="flex items-center gap-1.5 bg-ivory/50 rounded-full p-1 border border-border/30">
                    {(["cream", "parchment", "sand", "mist"] as const).map((bg) => (
                      <button
                        key={bg}
                        onClick={() => setCanvasBg(bg)}
                        className={`w-4 h-4 rounded-full border transition-all ${
                          canvasBg === bg 
                            ? "scale-125 border-cacao" 
                            : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                        style={{
                          backgroundColor: 
                            bg === "cream" ? "#FDFCF7" : 
                            bg === "parchment" ? "#F4EFE3" : 
                            bg === "sand" ? "#EFE8DC" : "#EAECE6"
                        }}
                        title={`Background: ${bg}`}
                      />
                    ))}
                  </div>
                )}

                {/* On-Skin Preview */}
                <button
                  onClick={() => setPreviewPlacement(previewPlacement === "card" ? "skin" : "card")}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold border transition-all ${
                    previewPlacement === "skin"
                      ? "bg-rose-gold/20 border-rose-gold text-cacao"
                      : "bg-white border-border/60 text-cacao/60 hover:text-cacao"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{previewPlacement === "skin" ? "Canvas View" : "Skin Preview"}</span>
                </button>

                {/* Show Reference Inspiration Image */}
                <button
                  onClick={() => {
                    setShowReference(!showReference);
                    if (previewPlacement === "skin") {
                      setPreviewPlacement("card"); // Reset to card layout when looking at reference
                    }
                  }}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold border transition-all ${
                    showReference
                      ? "bg-rose-gold/20 border-rose-gold text-cacao"
                      : "bg-white border-border/60 text-cacao/60 hover:text-cacao"
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{showReference ? "Hide Reference" : "Show Reference"}</span>
                </button>

              </div>
            </div>

            {/* Visual Canvas Display Frame */}
            <div 
              className={`relative rounded-[3.5rem] p-8 md:p-12 shadow-md transition-all duration-700 overflow-hidden flex items-center justify-center border ${
                previewPlacement === "skin" 
                  ? "bg-[#E6DEC9] border-[#D4CBB6]" 
                  : canvasBgClasses[canvasBg]
              }`}
              style={{ minHeight: "850px" }}
            >
              
              {/* Spiritual Sacred Geometry Background Grid (Subtle watermark) */}
              {renderMode === "metallic" && previewPlacement === "card" && (
                <div className="absolute inset-0 opacity-[0.025] flex items-center justify-center pointer-events-none select-none">
                  {/* Faint Flower of Life or Orbit lines */}
                  <svg width="600" height="600" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.1">
                    <circle cx="50" cy="50" r="45" />
                    <circle cx="50" cy="50" r="35" />
                    <circle cx="50" cy="50" r="25" />
                    <line x1="50" y1="5" x2="50" y2="95" />
                    <line x1="5" y1="50" x2="95" y2="50" />
                    <line x1="18.18" y1="18.18" x2="81.82" y2="81.82" />
                    <line x1="81.82" y1="18.18" x2="18.18" y2="81.82" />
                    {/* Concentric rings */}
                    <circle cx="50" cy="50" r="15" />
                    <circle cx="50" cy="50" r="5" />
                  </svg>
                </div>
              )}

              {/* Torso/Back Silhouette Overlay for Skin Preview */}
              {previewPlacement === "skin" && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none mix-blend-multiply opacity-35">
                  {/* Aesthetic spine/neck lineart */}
                  <svg width="100%" height="100%" viewBox="0 0 400 950" fill="none" stroke="#6b5e48" strokeWidth="2">
                    {/* Neck base outline */}
                    <path d="M 120,0 C 130,80 145,150 145,200 C 145,210 140,230 130,250 C 100,310 40,430 40,550 C 40,750 120,950 200,950 C 280,950 360,750 360,550 C 360,430 300,310 270,250 C 260,230 255,210 255,200 C 255,150 270,80 280,0" strokeDasharray="5,5" opacity="0.4" />
                    {/* Spine Line */}
                    <line x1="200" y1="100" x2="200" y2="900" strokeWidth="1" strokeDasharray="3,8" opacity="0.6" />
                    {/* Shoulder blades line */}
                    <path d="M 60,330 C 120,335 150,370 200,370 C 250,370 280,335 340,330" opacity="0.15" />
                    {/* Lower back curves */}
                    <path d="M 100,740 C 150,760 170,780 200,780 C 230,780 250,760 300,740" opacity="0.15" />
                  </svg>
                </div>
              )}

              {/* Flex Grid Container to split SVG and reference side-by-side */}
              <div className={`w-full h-full flex flex-col md:flex-row items-center justify-center gap-8 ${showReference ? "md:gap-12" : ""}`}>
                
                {/* Column 1: Interactive SVG */}
                <div className={`flex flex-col items-center justify-center ${showReference ? "w-full md:w-1/2" : "w-full"}`}>
                  {showReference && (
                    <div className="text-[10px] font-bold uppercase tracking-wider text-cacao/40 mb-4 text-center">
                      Interactive Digital Blueprint
                    </div>
                  )}
                  <svg
                    id="spiritual-tattoo-svg"
                    viewBox="0 0 400 950"
                    className={`w-full max-w-[340px] md:max-w-[370px] relative z-10 transition-all duration-500 ${
                      previewPlacement === "skin" ? "drop-shadow-[0_10px_20px_rgba(40,30,15,0.25)]" : "drop-shadow-[0_15px_35px_rgba(70,45,30,0.12)]"
                    }`}
                    style={{
                      filter: renderMode === "stencil" ? "none" : undefined
                    }}
                  >
                
                {/* 3D METALLIC GRADIENS & FILTER DEFINITIONS */}
                {renderMode === "metallic" && (
                  <defs>
                    {/* Metallic Silver Grad */}
                    <linearGradient id="silverMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4A4F54" />
                      <stop offset="20%" stopColor="#A8AEB2" />
                      <stop offset="40%" stopColor="#D2D7DA" />
                      <stop offset="50%" stopColor="#FFFFFF" />
                      <stop offset="60%" stopColor="#B3B8BC" />
                      <stop offset="80%" stopColor="#535A60" />
                      <stop offset="100%" stopColor="#1E2326" />
                    </linearGradient>

                    <linearGradient id="silverMetalLight" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="30%" stopColor="#C9D0D4" />
                      <stop offset="70%" stopColor="#7F878D" />
                      <stop offset="100%" stopColor="#3E4347" />
                    </linearGradient>

                    {/* Dark Charcoal Metal */}
                    <linearGradient id="charcoalMetal" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#151718" />
                      <stop offset="25%" stopColor="#2E3235" />
                      <stop offset="50%" stopColor="#41474B" />
                      <stop offset="75%" stopColor="#222527" />
                      <stop offset="100%" stopColor="#0B0C0C" />
                    </linearGradient>

                    {/* Dynamic Accent Gradient */}
                    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor={accentColors[accentColor].primary} />
                      <stop offset="100%" stopColor={accentColors[accentColor].secondary} />
                    </linearGradient>

                    {/* Peacock Eye Inner Glow (Deep mystical Indigo/Teal) */}
                    <radialGradient id="peacockEye" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#030712" />
                      <stop offset="40%" stopColor="#0F3846" />
                      <stop offset="75%" stopColor="#1A5C5E" />
                      <stop offset="90%" stopColor="#38A169" opacity="0.3" />
                      <stop offset="100%" stopColor="#1E2326" opacity="0" />
                    </radialGradient>

                    {/* Drop shadow filter */}
                    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#2D1A0F" floodOpacity="0.15" />
                    </filter>
                    
                    {/* Heavy metal shadow for 3D depth */}
                    <filter id="metalShadow" x="-10%" y="-10%" width="120%" height="120%">
                      <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.45" />
                    </filter>

                    {/* Bevel lighting effect for 3D metallic volume */}
                    <filter id="bevel">
                      <feGaussianBlur in="SourceAlpha" stdDeviation="1" result="blur" />
                      <feSpecularLighting in="blur" surfaceScale="5" specularConstant="1.2" specularExponent="20" lightingColor="#ffffff" result="specOut">
                        <fePointLight x="-5000" y="-10000" z="20000" />
                      </feSpecularLighting>
                      <feComposite in="specOut" in2="SourceAlpha" operator="in" result="specChar" />
                      <feComposite in="SourceGraphic" in2="specChar" operator="arithmetic" k1="0" k2="1" k3="0.8" k4="0" />
                    </filter>
                  </defs>
                )}

                {/* 1. DOTS & COSMIC ORBITS (Dots & Balance) */}
                <g 
                  id="dots-group"
                  onMouseEnter={() => setHoveredId("dots")}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(selectedId === "dots" ? null : "dots")}
                  className={`cursor-pointer transition-all duration-300 ${
                    isHighlighted("dots") ? "opacity-100 scale-102 filter drop-shadow-[0_0_8px_rgba(220,180,160,0.5)]" : "opacity-80 hover:opacity-100"
                  }`}
                  style={{ transformOrigin: "200px 475px" }}
                >
                  {/* Central Axis Dotted Line */}
                  <line x1="200" y1="30" x2="200" y2="920" stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} strokeWidth="1" strokeDasharray="3,12" />

                  {/* Concentric cosmic orbital lines around upper section */}
                  <circle cx="200" cy="120" r="75" fill="none" stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} strokeWidth="0.75" strokeDasharray="2,6" opacity="0.6" />
                  <circle cx="200" cy="120" r="90" fill="none" stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} strokeWidth="0.75" strokeDasharray="3,8" opacity="0.4" />
                  
                  {/* Small orbit planets (dots on the circles) */}
                  <circle cx="125" cy="120" r="3" fill={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} />
                  <circle cx="275" cy="120" r="3" fill={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} />
                  <circle cx="200" cy="30" r="3.5" fill={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} />
                  <circle cx="200" cy="210" r="3" fill={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} />
                  
                  {/* Small balance points flanking the Lotus */}
                  <circle cx="90" cy="530" r="2.5" fill={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} />
                  <circle cx="310" cy="530" r="2.5" fill={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} />
                  <circle cx="70" cy="530" r="1.5" fill={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} />
                  <circle cx="330" cy="530" r="1.5" fill={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} />
                  
                  {/* Balancing dots below the feather */}
                  <circle cx="200" cy="890" r="3.5" fill={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} />
                  <circle cx="200" cy="908" r="2.5" fill={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} />
                  <circle cx="200" cy="922" r="1.5" fill={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} />
                  
                  {/* Bottom Diamond Tip */}
                  <path d="M 200,930 L 204,936 L 200,942 L 196,936 Z" fill={renderMode === "stencil" ? "#000" : "url(#silverMetal)"} />
                </g>

                {/* 2. TRISHUL & SHAKTI SPIKES */}
                <g
                  id="trishul-group"
                  onMouseEnter={() => setHoveredId("trishul")}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(selectedId === "trishul" ? null : "trishul")}
                  className={`cursor-pointer transition-all duration-300 ${
                    isHighlighted("trishul") ? "scale-103" : "hover:scale-101"
                  }`}
                  style={{ transformOrigin: "200px 100px" }}
                >
                  {/* Sharp diamond crown tip */}
                  <path 
                    d="M 200,45 L 210,65 L 200,85 L 190,65 Z" 
                    fill={renderMode === "stencil" ? "none" : "url(#silverMetal)"}
                    stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                    strokeWidth="1.2"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />
                  {/* Small sphere at top of diamond tip */}
                  <circle 
                    cx="200" 
                    cy="33" 
                    r="5" 
                    fill={renderMode === "stencil" ? "none" : "url(#silverMetalLight)"}
                    stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                    strokeWidth="1"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />

                  {/* Dark Metallic Teardrop */}
                  <path
                    d="M 200,85 C 220,110 220,145 200,145 C 180,145 180,110 200,85 Z"
                    fill={renderMode === "stencil" ? "none" : "url(#charcoalMetal)"}
                    stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                    strokeWidth="1.5"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />

                  {/* Inner lining of teardrop */}
                  <path
                    d="M 200,98 C 210,115 210,135 200,135 C 190,135 190,115 200,98 Z"
                    fill="none"
                    stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                    strokeWidth="0.8"
                    opacity="0.75"
                  />

                  {/* Red Crystal Spikes - Left Side */}
                  <g>
                    {/* Spike 1 */}
                    <path
                      d="M 188,102 L 164,95 L 186,111 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#accentGrad)"}
                      stroke={renderMode === "stencil" ? "#000" : "none"}
                      strokeWidth={renderMode === "stencil" ? 1.2 : undefined}
                      className="transition-colors duration-300"
                    />
                    {/* Spike 2 */}
                    <path
                      d="M 185,116 L 150,116 L 183,127 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#accentGrad)"}
                      stroke={renderMode === "stencil" ? "#000" : "none"}
                      strokeWidth={renderMode === "stencil" ? 1.2 : undefined}
                      className="transition-colors duration-300"
                    />
                    {/* Spike 3 */}
                    <path
                      d="M 188,130 L 160,138 L 190,136 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#accentGrad)"}
                      stroke={renderMode === "stencil" ? "#000" : "none"}
                      strokeWidth={renderMode === "stencil" ? 1.2 : undefined}
                      className="transition-colors duration-300"
                    />
                  </g>

                  {/* Red Crystal Spikes - Right Side (Symmetrical) */}
                  <g>
                    {/* Spike 1 */}
                    <path
                      d="M 212,102 L 236,95 L 214,111 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#accentGrad)"}
                      stroke={renderMode === "stencil" ? "#000" : "none"}
                      strokeWidth={renderMode === "stencil" ? 1.2 : undefined}
                      className="transition-colors duration-300"
                    />
                    {/* Spike 2 */}
                    <path
                      d="M 215,116 L 250,116 L 217,127 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#accentGrad)"}
                      stroke={renderMode === "stencil" ? "#000" : "none"}
                      strokeWidth={renderMode === "stencil" ? 1.2 : undefined}
                      className="transition-colors duration-300"
                    />
                    {/* Spike 3 */}
                    <path
                      d="M 212,130 L 240,138 L 210,136 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#accentGrad)"}
                      stroke={renderMode === "stencil" ? "#000" : "none"}
                      strokeWidth={renderMode === "stencil" ? 1.2 : undefined}
                      className="transition-colors duration-300"
                    />
                  </g>
                </g>

                {/* 3. OM SYMBOL */}
                <g
                  id="om-group"
                  onMouseEnter={() => setHoveredId("om")}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(selectedId === "om" ? null : "om")}
                  className={`cursor-pointer transition-all duration-300 ${
                    isHighlighted("om") ? "scale-104" : "hover:scale-101"
                  }`}
                  style={{ transformOrigin: "200px 220px" }}
                >
                  {/* Background halo glow when selected */}
                  {isHighlighted("om") && renderMode === "metallic" && (
                    <circle cx="205" cy="220" r="45" fill={accentColors[accentColor].primary} opacity="0.12" filter="blur(10px)" className="transition-all" />
                  )}

                  {/* Main OM Body Path */}
                  {/* Left-top loop curve */}
                  <path
                    d="M 182,190 C 168,188 156,200 156,215 C 156,234 175,248 198,248 C 218,248 230,234 230,220 C 230,206 216,198 198,198 C 192,198 188,201 184,204"
                    fill="none"
                    stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                    strokeWidth="8"
                    strokeLinecap="round"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />
                  {/* Left-bottom extension loop */}
                  <path
                    d="M 196,248 C 218,248 235,260 235,282 C 235,302 208,314 188,314 C 166,314 154,298 154,284"
                    fill="none"
                    stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                    strokeWidth="8"
                    strokeLinecap="round"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />
                  {/* Right side tail flow */}
                  <path
                    d="M 198,220 C 215,220 250,218 262,242 C 272,262 265,285 252,295 C 244,301 237,301 237,295 C 237,288 245,282 250,270 C 255,258 253,240 236,234"
                    fill="none"
                    stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                    strokeWidth="6"
                    strokeLinecap="round"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />
                  {/* Chandra crescent at the top */}
                  <path
                    d="M 182,176 C 192,183 208,183 218,176"
                    fill="none"
                    stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                    strokeWidth="4"
                    strokeLinecap="round"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />
                  {/* Bindu dot */}
                  <circle
                    cx="200"
                    cy="166"
                    r="4"
                    fill={renderMode === "stencil" ? "none" : "url(#silverMetal)"}
                    stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                    strokeWidth="1.2"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />
                </g>

                {/* 4. SPIRAL & FLOW */}
                <g
                  id="spiral-group"
                  onMouseEnter={() => setHoveredId("spiral")}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(selectedId === "spiral" ? null : "spiral")}
                  className={`cursor-pointer transition-all duration-300 ${
                    isHighlighted("spiral") ? "scale-102" : "hover:scale-101"
                  }`}
                  style={{ transformOrigin: "200px 380px" }}
                >
                  {/* Background halo glow when selected */}
                  {isHighlighted("spiral") && renderMode === "metallic" && (
                    <ellipse cx="200" cy="385" rx="55" ry="40" fill={accentColors[accentColor].primary} opacity="0.1" filter="blur(12px)" />
                  )}

                  {/* Main Calligraphic Spiral Loop */}
                  <path
                    d="M 200,325 C 225,325 245,338 245,355 C 245,372 215,392 200,392 C 185,392 165,372 165,355 C 165,338 185,325 200,325 C 215,325 228,335 228,348 C 228,360 212,372 200,372 C 188,372 178,360 178,348 Z"
                    fill="none"
                    stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />

                  {/* Descending Loop 2 */}
                  <path
                    d="M 200,392 C 225,392 255,402 255,425 C 255,448 215,465 200,465 C 185,465 145,448 145,425 C 145,402 175,392 200,392 Z"
                    fill="none"
                    stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                    strokeWidth="3"
                    strokeLinecap="round"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />

                  {/* Symmetrical Swirling Tendril Wings */}
                  {/* Left wing swirl */}
                  <path
                    d="M 175,355 C 135,355 115,378 125,402 C 135,426 165,412 180,432 C 195,452 178,482 155,487"
                    fill="none"
                    stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />
                  {/* Left inner secondary thread */}
                  <path
                    d="M 180,370 C 150,370 135,385 140,402 C 145,419 168,410 175,424"
                    fill="none"
                    stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.8"
                  />

                  {/* Right wing swirl */}
                  <path
                    d="M 225,355 C 265,355 285,378 275,402 C 265,426 235,412 220,432 C 205,452 222,482 245,487"
                    fill="none"
                    stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />
                  {/* Right inner secondary thread */}
                  <path
                    d="M 220,370 C 250,370 265,385 260,402 C 255,419 232,410 225,424"
                    fill="none"
                    stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.8"
                  />
                </g>

                {/* 5. LOTUS FLOWER */}
                <g
                  id="lotus-group"
                  onMouseEnter={() => setHoveredId("lotus")}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(selectedId === "lotus" ? null : "lotus")}
                  className={`cursor-pointer transition-all duration-300 ${
                    isHighlighted("lotus") ? "scale-104" : "hover:scale-101"
                  }`}
                  style={{ transformOrigin: "200px 530px" }}
                >
                  {/* Background aura glow */}
                  {isHighlighted("lotus") && renderMode === "metallic" && (
                    <circle cx="200" cy="530" r="75" fill={accentColors[accentColor].primary} opacity="0.08" filter="blur(16px)" />
                  )}

                  {/* Outer Background Petals (Dark Charcoal Metal) */}
                  <g>
                    {/* Left flaring down background petal */}
                    <path
                      d="M 180,515 C 120,530 135,572 188,575 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#charcoalMetal)"}
                      stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                      strokeWidth="1"
                      filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                    />
                    {/* Right flaring down background petal */}
                    <path
                      d="M 220,515 C 280,530 265,572 212,575 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#charcoalMetal)"}
                      stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                      strokeWidth="1"
                      filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                    />
                  </g>

                  {/* Middle Layer Petals (Intermediate gradient) */}
                  <g>
                    {/* Left wide petal */}
                    <path
                      d="M 195,490 C 150,510 145,555 185,565 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#silverMetal)"}
                      stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                      strokeWidth="1"
                      filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                    />
                    {/* Right wide petal */}
                    <path
                      d="M 205,490 C 250,510 255,555 215,565 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#silverMetal)"}
                      stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                      strokeWidth="1"
                      filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                    />
                  </g>

                  {/* Inner Layer Petals (Silver Silver Metal) */}
                  <g>
                    {/* Left inner petal */}
                    <path
                      d="M 198,475 C 168,500 170,545 198,560 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#silverMetal)"}
                      stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                      strokeWidth="1.2"
                      filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                    />
                    {/* Right inner petal */}
                    <path
                      d="M 202,475 C 232,500 230,545 202,560 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#silverMetal)"}
                      stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                      strokeWidth="1.2"
                      filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                    />
                  </g>

                  {/* Center Upright Petal (Core focal petal) */}
                  <path
                    d="M 200,460 C 215,495 215,545 200,560 C 185,545 185,495 200,460 Z"
                    fill={renderMode === "stencil" ? "none" : "url(#silverMetalLight)"}
                    stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                    strokeWidth="1.5"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />

                  {/* Petal Veins / Fine Linework Shading */}
                  <g opacity="0.6">
                    {/* Center petal lines */}
                    <line x1="200" y1="480" x2="200" y2="550" stroke={renderMode === "stencil" ? "#000" : "#2D3235"} strokeWidth="0.8" />
                    <path d="M 200,500 C 194,515 192,535 196,550" fill="none" stroke={renderMode === "stencil" ? "#000" : "#2D3235"} strokeWidth="0.5" />
                    <path d="M 200,500 C 206,515 208,535 204,550" fill="none" stroke={renderMode === "stencil" ? "#000" : "#2D3235"} strokeWidth="0.5" />
                    
                    {/* Outer petal lines (left and right) */}
                    <path d="M 175,510 C 160,525 158,540 170,555" fill="none" stroke={renderMode === "stencil" ? "#000" : "#A8AEB2"} strokeWidth="0.5" />
                    <path d="M 225,510 C 240,525 242,540 230,555" fill="none" stroke={renderMode === "stencil" ? "#000" : "#A8AEB2"} strokeWidth="0.5" />
                  </g>

                  {/* Bottom Cradle / Calyx Petals */}
                  <g>
                    {/* Left bottom cradling scroll */}
                    <path
                      d="M 200,558 C 165,562 165,585 200,590 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#silverMetal)"}
                      stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                      strokeWidth="1"
                      filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                    />
                    {/* Right bottom cradling scroll */}
                    <path
                      d="M 200,558 C 235,562 235,585 200,590 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#silverMetal)"}
                      stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                      strokeWidth="1"
                      filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                    />
                    {/* Center lower drop tip */}
                    <path
                      d="M 200,558 L 206,580 L 200,598 L 194,580 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#silverMetalLight)"}
                      stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                      strokeWidth="1.2"
                      filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                    />
                  </g>
                </g>

                {/* 6. PEACOCK FEATHER */}
                <g
                  id="feather-group"
                  onMouseEnter={() => setHoveredId("feather")}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(selectedId === "feather" ? null : "feather")}
                  className={`cursor-pointer transition-all duration-300 ${
                    isHighlighted("feather") ? "scale-102" : "hover:scale-101"
                  }`}
                  style={{ transformOrigin: "200px 720px" }}
                >
                  {/* Center feather shaft (Rachis) */}
                  <line
                    x1="200"
                    y1="598"
                    x2="200"
                    y2="835"
                    stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                  />
                  {/* Shaft groove highlight */}
                  {renderMode === "metallic" && (
                    <line x1="200" y1="600" x2="200" y2="830" stroke="#0B0C0C" strokeWidth="0.8" />
                  )}

                  {/* FEATHER BARBS (Aesthetic fine linear hair paths spreading outwards) */}
                  <g opacity="0.85">
                    {/* Left barbs */}
                    <path
                      d="
                        M 200,605 Q 165,612 145,630
                        M 200,620 Q 155,632 135,660
                        M 200,635 Q 145,650 128,685
                        M 200,650 Q 138,672 120,710
                        M 200,665 Q 130,695 115,735
                        M 200,680 Q 125,720 112,760
                        M 200,695 Q 120,740 112,785
                        M 200,710 Q 120,760 115,805
                        M 200,725 Q 120,780 120,820
                        M 200,740 Q 125,795 128,832
                        M 200,755 Q 130,810 138,842
                        M 200,770 Q 140,820 148,848
                        M 200,785 Q 150,830 160,854
                        M 200,800 Q 160,838 172,858
                        M 200,815 Q 170,845 182,860
                        M 200,825 Q 185,850 192,862
                      "
                      fill="none"
                      stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />

                    {/* Right barbs (Symmetrical) */}
                    <path
                      d="
                        M 200,605 Q 235,612 255,630
                        M 200,620 Q 245,632 265,660
                        M 200,635 Q 255,650 272,685
                        M 200,650 Q 262,672 280,710
                        M 200,665 Q 270,695 285,735
                        M 200,680 Q 275,720 288,760
                        M 200,695 Q 280,740 288,785
                        M 200,710 Q 280,760 285,805
                        M 200,725 Q 280,780 280,820
                        M 200,740 Q 275,795 272,832
                        M 200,755 Q 270,810 262,842
                        M 200,770 Q 260,820 252,848
                        M 200,785 Q 250,830 240,854
                        M 200,800 Q 240,838 228,858
                        M 200,815 Q 230,845 218,860
                        M 200,825 Q 215,850 208,862
                      "
                      fill="none"
                      stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </g>

                  {/* Outer silhouette line linking barb tips */}
                  <path
                    d="M 200,598 C 130,620 100,700 120,830 C 130,845 160,865 200,865 C 240,865 270,845 280,830 C 300,700 270,620 200,598"
                    fill="none"
                    stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                    strokeWidth="1.5"
                    strokeDasharray="4,8"
                    opacity="0.4"
                  />

                  {/* FEATHER EYE (Ocellus) */}
                  <g>
                    {/* Outer ring of the eye */}
                    <path
                      d="M 200,642 C 172,662 172,710 200,730 C 228,710 228,662 200,642 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#charcoalMetal)"}
                      stroke={renderMode === "stencil" ? "#000" : "url(#silverMetal)"}
                      strokeWidth="1.2"
                      filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                    />
                    
                    {/* Mystical color gradient fill for metallic 3D version */}
                    {renderMode === "metallic" && (
                      <path
                        d="M 200,646 C 175,664 175,706 200,724 C 225,706 225,664 200,646 Z"
                        fill="url(#peacockEye)"
                        opacity="0.9"
                      />
                    )}

                    {/* Inner core metallic outline ring */}
                    <path
                      d="M 200,662 C 185,675 185,698 200,712 C 215,698 215,675 200,662 Z"
                      fill="none"
                      stroke={renderMode === "stencil" ? "#000" : "url(#silverMetalLight)"}
                      strokeWidth="1.5"
                      filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                    />

                    {/* Small inner core metallic teardrop drop detail */}
                    <path
                      d="M 200,674 C 192,682 192,694 200,702 C 208,694 208,682 200,674 Z"
                      fill={renderMode === "stencil" ? "none" : "url(#silverMetal)"}
                      stroke={renderMode === "stencil" ? "#000" : "none"}
                    />
                  </g>
                </g>

                {/* 7. HEART (INNER CORE) */}
                <g
                  id="heart-group"
                  onMouseEnter={() => setHoveredId("heart")}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(selectedId === "heart" ? null : "heart")}
                  className={`cursor-pointer transition-all duration-300 ${
                    isHighlighted("heart") ? "scale-115 filter drop-shadow-[0_0_12px_rgba(229,62,62,0.6)]" : "hover:scale-108"
                  }`}
                  style={{ transformOrigin: "200px 846px" }}
                >
                  {/* Background halo glow when active */}
                  {isHighlighted("heart") && renderMode === "metallic" && (
                    <circle cx="200" cy="846" r="25" fill={accentColors[accentColor].primary} opacity="0.3" filter="blur(8px)" />
                  )}

                  {/* Sacred Small Heart at feather bottom */}
                  <path
                    d="M 200,836 C 193,828 178,828 178,843 C 178,858 200,875 200,880 C 200,875 222,858 222,843 C 222,828 207,828 200,836 Z"
                    fill={renderMode === "stencil" ? "none" : "url(#accentGrad)"}
                    stroke={renderMode === "stencil" ? "#000" : "url(#charcoalMetal)"}
                    strokeWidth="1.5"
                    filter={renderMode === "metallic" ? "url(#bevel)" : undefined}
                    className="transition-colors duration-300"
                  />
                </g>

              </svg>
              
                </div> {/* End of Column 1 */}

                {/* Column 2: Reference Image */}
                {showReference && (
                  <div className="flex flex-col items-center justify-center w-full md:w-1/2 py-6 border-t md:border-t-0 md:border-l border-[#dfd5c2] pl-0 md:pl-8">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-cacao/40 mb-4 text-center">
                      Original Inspiration Idea
                    </div>
                    <div className="relative rounded-2xl overflow-hidden border border-border/40 shadow-sm max-w-[240px] md:max-w-[260px] bg-white p-2">
                      <img 
                        src={tattooIdea} 
                        alt="Original Spiritual Tattoo Idea reference" 
                        className="w-full h-auto object-contain mix-blend-multiply rounded-2xl"
                      />
                    </div>
                  </div>
                )}
                
              </div> {/* End of Flex Grid Container */}
            </div>

            {/* Print/Download Button row */}
            <div className="flex gap-4 items-center justify-end">
              <button
                onClick={handleDownloadStencil}
                className="flex items-center gap-2 rounded-full border border-border/80 hover:border-cacao bg-white text-cacao font-bold text-xs py-3 px-6 hover:shadow transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Printer className="w-4 h-4 text-rose-gold" />
                <span>Print Stencil Blueprint</span>
              </button>

              <button
                onClick={() => {
                  setSelectedId(null);
                  setAccentColor("red");
                  setRenderMode("metallic");
                  setPreviewPlacement("card");
                  setCanvasBg("cream");
                }}
                className="flex items-center gap-2 rounded-full border border-border/60 hover:border-cacao bg-white text-cacao/60 hover:text-cacao font-bold text-xs p-3 hover:shadow transition-all"
                title="Reset customizations"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* RIGHT COLUMN: Meaning & Benefits List */}
          <div className={`${showReference ? "lg:col-span-4" : "lg:col-span-5"} flex flex-col gap-6 transition-all duration-500`}>
            
            {/* Sidebar title */}
            <div className="flex flex-col gap-1">
              <h2 className="font-heading text-2xl text-cacao font-semibold">
                Meaning &amp; Benefits
              </h2>
              <p className="text-xs text-cacao/50 font-body">
                Hover or tap elements on the design or list to investigate their spiritual context.
              </p>
            </div>

            {/* Elements Cards Accordion Stack */}
            <div className="flex flex-col gap-4 max-h-[800px] overflow-y-auto pr-2 scrollbar-none">
              
              {elementsData.map((elem) => {
                const active = isHighlighted(elem.id);
                
                return (
                  <motion.div
                    key={elem.id}
                    layoutId={`card-${elem.id}`}
                    onMouseEnter={() => setHoveredId(elem.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => setSelectedId(selectedId === elem.id ? null : elem.id)}
                    className={`rounded-[2rem] p-6 text-left cursor-pointer border transition-all duration-300 ${
                      active
                        ? "bg-white luxury-shadow scale-[1.01]"
                        : "bg-white/40 border-border/40 hover:bg-white hover:border-border/80"
                    }`}
                    style={{
                      borderColor: active ? accentColors[accentColor].primary : undefined
                    }}
                  >
                    
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div 
                          className={`p-2.5 rounded-full transition-all duration-300 ${
                            active 
                              ? "bg-cacao text-ivory" 
                              : "bg-ivory border border-border/40 text-cacao/60"
                          }`}
                          style={{
                            backgroundColor: active ? accentColors[accentColor].primary : undefined,
                            color: active ? "#fff" : undefined
                          }}
                        >
                          {elem.icon}
                        </div>

                        <div className="flex flex-col">
                          <h3 className="font-heading text-lg font-bold text-cacao leading-tight">
                            {elem.title}
                          </h3>
                          <span className="text-[10px] font-bold text-rose-gold tracking-wide uppercase">
                            {elem.subtitle}
                          </span>
                        </div>
                      </div>

                      {/* Spark glow in customized color */}
                      {active && (
                        <div 
                          className="w-2.5 h-2.5 rounded-full animate-ping"
                          style={{ backgroundColor: accentColors[accentColor].primary }}
                        />
                      )}
                    </div>

                    {/* Body content (Expanded on Hover/Selection) */}
                    <div className="flex flex-col gap-3 font-body">
                      
                      {/* Lore text */}
                      <p className="text-xs text-cacao/75 leading-relaxed">
                        {elem.lore}
                      </p>

                      {/* Metadata: Chakra */}
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-cacao/50">
                        <span className="text-rose-gold uppercase tracking-wider text-[9px]">Chakra:</span>
                        <span>{elem.chakra}</span>
                      </div>

                      {/* Benefits tags list */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {elem.benefits.map((benefit, idx) => (
                          <span 
                            key={idx}
                            className="rounded-full bg-ivory border border-border/40 px-2.5 py-1 text-[9px] font-semibold text-cacao/70"
                          >
                            + {benefit}
                          </span>
                        ))}
                      </div>

                    </div>

                  </motion.div>
                );
              })}

            </div>

            {/* Explanatory Callout */}
            <div className="bg-white/60 backdrop-blur border border-border/40 rounded-3xl p-5 text-left flex items-start gap-3">
              <Info className="w-5 h-5 text-rose-gold shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <span className="font-heading text-sm text-cacao font-bold leading-tight">
                  Tattoo Artistry Guidelines
                </span>
                <p className="text-[11px] text-cacao/60 leading-relaxed font-body">
                  This design has been configured symmetrically, making it perfect for spinal alignment, forearm sleeve, or calf placements. The vector blueprint can be rescaled indefinitely by your tattoo artist without loss of resolution.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </PageTransition>
  );
};
