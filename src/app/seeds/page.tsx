import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seeds — GrowPain",
  description:
    "Exotic and slow-grower seeds, with the conditions they need to wake up.",
};

const BUY_URL = "https://www.amazon.com/s?k=exotic+plant+seeds";

type Seed = {
  name: string;
  scientific: string;
  origin: string;
  poetic: string;
  light: string;
  temp: string;
  soil: string;
  water: string;
  patience: string;
};

const seeds: Seed[] = [
  {
    name: "Blue Lotus",
    scientific: "Nymphaea caerulea",
    origin: "Nile delta",
    poetic: "for what rises from still water",
    light: "Full sun, 8+ hours",
    temp: "Warm: 21–30°C / 70–86°F",
    soil: "Aquatic loam, submerged in 15–45 cm of still water",
    water: "Standing water, never dry",
    patience: "Germinates 2–4 weeks. Blooms in year two.",
  },
  {
    name: "Bird of Paradise",
    scientific: "Strelitzia reginae",
    origin: "South Africa",
    poetic: "for slow theatrical patience",
    light: "Bright, indirect to full sun",
    temp: "18–24°C / 65–75°F. No frost.",
    soil: "Free-draining, sandy loam",
    water: "Soak seeds 24h before sowing. Keep moist, not wet.",
    patience: "Germinates 1–3 months. Blooms in 3–5 years.",
  },
  {
    name: "Japanese Maple",
    scientific: "Acer palmatum",
    origin: "Japan, Korea",
    poetic: "for what asks for cold first",
    light: "Dappled shade. Filtered morning sun.",
    temp: "Cold stratification: 90 days at 1–5°C / 34–41°F",
    soil: "Acidic, well-drained, leaf mould",
    water: "Even moisture. Hates wet feet.",
    patience: "Germinates after stratification. Sapling in year one.",
  },
  {
    name: "Frankincense",
    scientific: "Boswellia sacra",
    origin: "Arabian Peninsula, Horn of Africa",
    poetic: "for old prayers and resin",
    light: "Full sun, dry heat",
    temp: "24–32°C / 75–90°F. No frost ever.",
    soil: "Gritty, lean, alkaline. Rock crevices welcome.",
    water: "Sparingly. Drought-adapted.",
    patience: "Germinates 4–8 weeks. Slow grower.",
  },
  {
    name: "Sacred Lotus",
    scientific: "Nelumbo nucifera",
    origin: "Asia, Australia",
    poetic: "for the mud I rose out of",
    light: "Full sun, 6+ hours",
    temp: "21–32°C / 70–90°F water temperature",
    soil: "Heavy clay loam, submerged in 30–60 cm of water",
    water: "Always submerged. Still water.",
    patience: "Scarify seeds. Germinates 1–2 weeks. Blooms year one.",
  },
  {
    name: "Ghost Pepper",
    scientific: "Capsicum chinense 'Bhut Jolokia'",
    origin: "Northeast India",
    poetic: "for the heat you choose",
    light: "Full sun",
    temp: "Germinate at 27–32°C / 80–90°F",
    soil: "Rich, well-drained, slightly acidic",
    water: "Consistent. Let surface dry between waterings.",
    patience: "Germinates 2–6 weeks. Fruits in 3–4 months.",
  },
  {
    name: "Saffron Crocus",
    scientific: "Crocus sativus",
    origin: "Greece, Iran",
    poetic: "for the threadbare gold",
    light: "Full sun in autumn",
    temp: "Cool: 10–18°C / 50–65°F. Dormant in summer heat.",
    soil: "Sharp drainage, sandy loam",
    water: "Wet in autumn growth, bone dry in summer",
    patience: "Corms (not seeds). Blooms 6 weeks after planting.",
  },
  {
    name: "Mimosa pudica",
    scientific: "Mimosa pudica",
    origin: "Central & South America",
    poetic: "for the leaves that close at touch",
    light: "Bright, indirect to filtered sun",
    temp: "20–30°C / 68–86°F",
    soil: "Light, well-drained, neutral pH",
    water: "Soak seeds 24h. Keep evenly moist.",
    patience: "Germinates 1–2 weeks. Sensitive in 4–6 weeks.",
  },
];

export default function SeedsPage() {
  return (
    <div className="px-6 sm:px-10">
      <section className="max-w-3xl mx-auto pt-12 sm:pt-20 pb-10">
        <Link
          href="/"
          className="text-sm text-ink-soft hover:text-moss transition"
        >
          ← back to feelings
        </Link>
        <h1 className="mt-6 font-display italic text-4xl sm:text-6xl leading-tight text-ink">
          seeds that take their time
        </h1>
        <p className="mt-6 text-ink-soft text-lg leading-relaxed">
          Exotic seeds — the ones that ask for cold, for waiting, for the
          right kind of light. Each one has a condition it needs to wake up.
          Read them carefully. Patience is part of the price.
        </p>
        <p className="mt-4 text-sm text-ink-soft italic">
          Looking for fast greens?{" "}
          <Link
            href="/microgreens"
            className="text-moss hover:text-ink transition"
          >
            microgreens are on their own page →
          </Link>
        </p>
      </section>

      <section className="max-w-5xl mx-auto pb-16">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {seeds.map((s) => (
            <li
              key={s.name}
              className="border border-cream-deep rounded-sm p-6 hover:border-moss-soft transition bg-cream"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-2xl text-ink">{s.name}</h2>
                <span className="text-xs text-ink-soft italic">{s.origin}</span>
              </div>
              <p className="text-xs italic text-ink-soft/70 mt-1">
                {s.scientific}
              </p>
              <p className="mt-3 font-display italic text-ink-soft">
                {s.poetic}
              </p>

              <dl className="mt-5 space-y-2 text-sm">
                <Row k="light" v={s.light} />
                <Row k="temp" v={s.temp} />
                <Row k="soil" v={s.soil} />
                <Row k="water" v={s.water} />
                <Row k="patience" v={s.patience} />
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-3xl mx-auto pb-24 text-center">
        <p className="font-display italic text-2xl text-ink mb-6">
          choose what you can wait for
        </p>
        <a
          href={BUY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 bg-moss text-cream font-display tracking-wide rounded-sm hover:bg-ink transition"
        >
          shop exotic seeds →
        </a>
        <p className="mt-4 text-xs text-ink-soft/70 italic">
          links out to a curated search. our own germination kits live on the
          plant pages.
        </p>
      </section>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-3">
      <dt className="w-20 shrink-0 text-xs uppercase tracking-wider text-moss-soft pt-0.5">
        {k}
      </dt>
      <dd className="text-ink-soft">{v}</dd>
    </div>
  );
}
