export type Plant = {
  slug: string;
  name: string;
  scientific: string;
  poemLine: string;
  emotionSlugs: string[];
  description: string;
  care: {
    light: string;
    water: string;
    difficulty: "easy" | "medium" | "patient";
  };
  priceCents: number;
  hasGerminationKit: boolean;
  inStock: boolean;
  hue: string;
};

export const plants: Plant[] = [
  {
    slug: "rosemary",
    name: "Rosemary",
    scientific: "Salvia rosmarinus",
    poemLine: "for what I refuse to forget.",
    emotionSlugs: ["memory", "past-love"],
    description:
      "the herb of remembrance, sharp and resinous. brush a leaf and the whole afternoon comes back.",
    care: {
      light: "bright, direct sun",
      water: "let the top inch dry between drinks",
      difficulty: "easy",
    },
    priceCents: 1400,
    hasGerminationKit: true,
    inStock: true,
    hue: "from-emerald-900/70 to-stone-700/70",
  },
  {
    slug: "marigold",
    name: "Marigold",
    scientific: "Tagetes erecta",
    poemLine: "for grief held in colour.",
    emotionSlugs: ["grief"],
    description:
      "the flower people leave for the dead. orange so loud it argues with the dark.",
    care: {
      light: "full sun, six hours or more",
      water: "regular, not soggy",
      difficulty: "easy",
    },
    priceCents: 900,
    hasGerminationKit: true,
    inStock: true,
    hue: "from-orange-700/70 to-amber-500/70",
  },
  {
    slug: "jasmine",
    name: "Jasmine",
    scientific: "Jasminum sambac",
    poemLine: "for the love that was.",
    emotionSlugs: ["past-love", "memory"],
    description:
      "blooms at night and means it. a perfume that finds you before you find it.",
    care: {
      light: "bright, indirect — a little morning sun",
      water: "keep moist while flowering",
      difficulty: "medium",
    },
    priceCents: 1800,
    hasGerminationKit: false,
    inStock: true,
    hue: "from-rose-200/70 to-amber-100/70",
  },
  {
    slug: "snake-plant",
    name: "Snake Plant",
    scientific: "Dracaena trifasciata",
    poemLine: "for what survived being forgotten.",
    emotionSlugs: ["survival", "loneliness"],
    description:
      "forgive yourself the months you didn't water it. it forgave you, kept growing.",
    care: {
      light: "anything from low to bright",
      water: "every two to three weeks. less in winter.",
      difficulty: "easy",
    },
    priceCents: 2200,
    hasGerminationKit: false,
    inStock: true,
    hue: "from-emerald-800/70 to-teal-900/70",
  },
  {
    slug: "aloe",
    name: "Aloe Vera",
    scientific: "Aloe barbadensis miller",
    poemLine: "for the wounds that needed tending.",
    emotionSlugs: ["healing"],
    description:
      "carries its own medicine inside its leaves. break one open when the day breaks you.",
    care: {
      light: "bright, indirect",
      water: "soak then let dry — it doesn't like wet feet",
      difficulty: "easy",
    },
    priceCents: 1600,
    hasGerminationKit: false,
    inStock: true,
    hue: "from-lime-700/70 to-emerald-600/70",
  },
  {
    slug: "lotus",
    name: "Lotus",
    scientific: "Nelumbo nucifera",
    poemLine: "for the mud I rose out of.",
    emotionSlugs: ["transformation"],
    description:
      "needs the murk to make the bloom. there is no shortcut and no shame in where it begins.",
    care: {
      light: "full sun on the water",
      water: "submerged — a wide shallow bowl, still and warm",
      difficulty: "patient",
    },
    priceCents: 3200,
    hasGerminationKit: true,
    inStock: true,
    hue: "from-pink-200/70 to-rose-300/70",
  },
  {
    slug: "bamboo",
    name: "Lucky Bamboo",
    scientific: "Dracaena sanderiana",
    poemLine: "for the bend that didn't break me.",
    emotionSlugs: ["resilience"],
    description:
      "leans into wind. teaches the trick of giving without giving up.",
    care: {
      light: "bright, indirect — never harsh",
      water: "in water: change weekly. in soil: keep evenly moist.",
      difficulty: "easy",
    },
    priceCents: 1500,
    hasGerminationKit: false,
    inStock: true,
    hue: "from-green-700/70 to-emerald-500/70",
  },
  {
    slug: "peace-lily",
    name: "Peace Lily",
    scientific: "Spathiphyllum wallisii",
    poemLine: "for the quiet hours, kept company.",
    emotionSlugs: ["loneliness", "healing"],
    description:
      "tells you when it's thirsty by drooping. lifts itself again the moment you arrive.",
    care: {
      light: "low to medium, no direct sun",
      water: "weekly — when the leaves begin to soften",
      difficulty: "easy",
    },
    priceCents: 2000,
    hasGerminationKit: false,
    inStock: true,
    hue: "from-stone-200/70 to-emerald-200/70",
  },
  {
    slug: "lavender",
    name: "Lavender",
    scientific: "Lavandula angustifolia",
    poemLine: "for the mind that won't settle.",
    emotionSlugs: ["anxious"],
    description:
      "small purple permission to slow down. crush a stem, breathe, repeat.",
    care: {
      light: "full sun, the more the better",
      water: "sparingly — it likes a hard life",
      difficulty: "medium",
    },
    priceCents: 1700,
    hasGerminationKit: true,
    inStock: true,
    hue: "from-violet-400/70 to-indigo-500/70",
  },
  {
    slug: "mint",
    name: "Mint",
    scientific: "Mentha spicata",
    poemLine: "for the fresh start, again.",
    emotionSlugs: ["beginning", "healing"],
    description:
      "grows like it has somewhere to be. give it a pot of its own — it doesn't share.",
    care: {
      light: "part sun, part shade",
      water: "regular — keep the soil from going dusty",
      difficulty: "easy",
    },
    priceCents: 800,
    hasGerminationKit: true,
    inStock: true,
    hue: "from-emerald-400/70 to-teal-500/70",
  },
  {
    slug: "sunflower",
    name: "Sunflower",
    scientific: "Helianthus annuus",
    poemLine: "for the day that finally turns its face to the light.",
    emotionSlugs: ["beginning", "transformation"],
    description:
      "follows the sun while it can. teaches the body what to do on the brighter days.",
    care: {
      light: "full sun — that's the whole point",
      water: "deep, less often — it sends roots down hard",
      difficulty: "easy",
    },
    priceCents: 600,
    hasGerminationKit: true,
    inStock: true,
    hue: "from-yellow-400/70 to-amber-500/70",
  },
  {
    slug: "money-plant",
    name: "Money Plant",
    scientific: "Epipremnum aureum",
    poemLine: "for the slow good thing.",
    emotionSlugs: ["beginning", "survival"],
    description:
      "trails wherever you let it. forgives almost everything. grows the way patience does.",
    care: {
      light: "low to bright, not direct",
      water: "when the top of the soil is dry",
      difficulty: "easy",
    },
    priceCents: 1200,
    hasGerminationKit: false,
    inStock: true,
    hue: "from-green-500/70 to-emerald-700/70",
  },
];

export function plantBySlug(slug: string): Plant | undefined {
  return plants.find((p) => p.slug === slug);
}

export function plantsByEmotion(emotionSlug: string): Plant[] {
  return plants.filter((p) => p.emotionSlugs.includes(emotionSlug));
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
