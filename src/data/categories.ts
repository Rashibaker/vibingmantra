export interface Category {
  slug: string;
  name: string;
  title: string;
  description: string;
  tips: string[];
  faqs: { question: string; answer: string }[];
}

export const categories: Category[] = [
  {
    slug: "candles",
    name: "Candles",
    title: "Candles for every mood and mantra.",
    description: "Hand-poured candles crafted for calm evenings, sacred corners, meditation, gifting, and daily intention setting.",
    tips: [
      "Let the wax melt entirely to the edge on the first burn to prevent tunneling.",
      "Trim the wick to 1/4 inch before each burn to maintain a clean, soot-free flame.",
      "Always set a silent intention before lighting your candle to guide your mental focus."
    ],
    faqs: [
      {
        question: "What is special about wooden wicks?",
        answer: "Wooden wicks create a relaxing crackling sound similar to a tiny fireplace, burning cleaner and wider than traditional cotton wicks."
      },
      {
        question: "How long should I burn my candle?",
        answer: "We recommend burning for 2 to 3 hours at a time, allowing a full pool of melted wax to cover the surface for optimal scent release."
      }
    ]
  },
  {
    slug: "bath-rituals",
    name: "Bath Rituals",
    title: "Bath salts for slow sacred self-care.",
    description: "Mineral-rich bath blends created for relaxation, cleansing, softness, and beautiful mindful pauses.",
    tips: [
      "Pour your bath salts under hot running water to dissolve them quickly and release natural aromatherapy oils.",
      "Place herbs in the included reusable tea bag if you prefer a sediment-free soak.",
      "Close your eyes, breathe in the botanical steam, and focus on physical and spiritual replenishment."
    ],
    faqs: [
      {
        question: "Can I use these salts in a foot soak?",
        answer: "Absolutely. Add 2 tablespoons of salt to a small basin of warm water for a soothing, grounding foot ritual."
      },
      {
        question: "Are these bath salts safe for sensitive skin?",
        answer: "Our blends contain premium natural oils and authentic sea minerals. We recommend testing a small amount first if you have sensitive skin."
      }
    ]
  },
  {
    slug: "aura-kits",
    name: "Aura Kits",
    title: "Aura-building kits for intentional energy.",
    description: "Beautifully curated ritual kits with potion-inspired bottles, crystals, incense, and intention cards.",
    tips: [
      "Spritz mist lightly above your head, allowing the micro-droplets to land on your aura and scalp.",
      "Use Palo Santo smoke slowly, tracing from the center of the room outward to wash away stale energy.",
      "Sit with the raw crystal, letting it act as a sensory anchor for your morning manifestation journaling."
    ],
    faqs: [
      {
        question: "Are your crystals authentic?",
        answer: "Yes, all crystals inside our kits are genuine, carefully selected, and gently washed in natural salt water before being packed."
      },
      {
        question: "Is Palo Santo ethically sourced?",
        answer: "We partner exclusively with distributors who harvest wood from naturally fallen trunks and branches in certified Peruvian reserves."
      }
    ]
  },
  {
    slug: "vastu-decor",
    name: "Vastu Decor",
    title: "Home decor inspired by balance and flow.",
    description: "Elegant vastu-inspired decor pieces designed for entrances, corners, workspaces, and peaceful rooms.",
    tips: [
      "Place the Golden 7 Running Horses facing inside your living room or office to welcome success and power.",
      "Position the Laughing Buddha Statue at eye level facing the entrance to draw in joy and wealth.",
      "Mount the Vastu Chakra Chart Plate in bedrooms, offices, or meditation nooks for balanced, positive energy.",
      "Wipe the Gemstone Brass Peacock occasionally to preserve its royal gold luster and gemstone energy."
    ],
    faqs: [
      {
        question: "What is Vastu Shastra?",
        answer: "Vastu is the traditional Indian science of building design and spatial placement, promoting harmony, prosperity, and wellness."
      },
      {
        question: "How do I care for solid brass?",
        answer: "Wipe with a dry soft cloth regularly. When brass naturally oxidizes over time, polish it with lemon juice and salt or metal cleaners."
      }
    ]
  }
];
