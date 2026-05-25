import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Microgreens — GrowPain",
  description:
    "Fast greens. Seven to fourteen days from seed to harvest. Grown on a tray on your counter.",
};

const BUY_URL = "https://www.amazon.com/s?k=microgreen+seeds";

type Micro = {
  name: string;
  poetic: string;
  daysToHarvest: string;
  soak: string;
  light: string;
  notes: string;
};

const microgreens: Micro[] = [
  {
    name: "Radish",
    poetic: "the easiest start",
    daysToHarvest: "7–10 days",
    soak: "No soak needed",
    light: "Bright window or grow light after day 3",
    notes: "Peppery and crisp. Forgiving for first-timers.",
  },
  {
    name: "Pea Shoots",
    poetic: "sweet and tendril-soft",
    daysToHarvest: "10–14 days",
    soak: "Soak 8–12 hours",
    light: "Bright indirect light",
    notes: "Crunchy. Cut and they regrow once or twice.",
  },
  {
    name: "Sunflower",
    poetic: "nutty, substantial",
    daysToHarvest: "8–12 days",
    soak: "Soak 12 hours",
    light: "Weight tray for first 3 days, then full light",
    notes: "Hull each seedling — the shells are bitter.",
  },
  {
    name: "Broccoli",
    poetic: "for tiny serious greens",
    daysToHarvest: "8–12 days",
    soak: "No soak",
    light: "Bright light after day 3",
    notes: "Mild, sulfurous. Densest sulforaphane of the bunch.",
  },
  {
    name: "Cilantro",
    poetic: "if you're patient",
    daysToHarvest: "16–25 days",
    soak: "Soak 12 hours, crack seeds gently",
    light: "Indirect, even moisture",
    notes: "Slowest grower here. Worth it for the taste.",
  },
  {
    name: "Mustard",
    poetic: "for heat without a chilli",
    daysToHarvest: "7–10 days",
    soak: "No soak",
    light: "Bright after day 3",
    notes: "Spicy, wasabi-adjacent. Use sparingly.",
  },
  {
    name: "Beet",
    poetic: "ruby on the stem",
    daysToHarvest: "10–14 days",
    soak: "Soak 6–8 hours",
    light: "Bright indirect",
    notes: "Earthy. Stems stay vivid red.",
  },
  {
    name: "Amaranth",
    poetic: "magenta and tiny",
    daysToHarvest: "10–14 days",
    soak: "No soak — seeds are tiny",
    light: "Bright light from day 4",
    notes: "Mild, beet-like. Visually striking on plates.",
  },
];

export default function MicrogreensPage() {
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
          microgreens, for the impatient
        </h1>
        <p className="mt-6 text-ink-soft text-lg leading-relaxed">
          Seven to fourteen days from seed to harvest. A tray on the counter,
          a windowsill, a paper towel for the first dark days. The shortest
          loop between sowing and eating.
        </p>
        <p className="mt-4 text-sm text-ink-soft italic">
          Want something slower?{" "}
          <Link
            href="/seeds"
            className="text-moss hover:text-ink transition"
          >
            exotic seeds are here →
          </Link>
        </p>
      </section>

      <section className="max-w-3xl mx-auto pb-12">
        <div className="border-l-2 border-moss-soft pl-6 py-2">
          <p className="font-display italic text-xl text-ink">how to grow them</p>
          <ol className="mt-4 space-y-2 text-ink-soft text-sm leading-relaxed list-decimal list-inside">
            <li>Soak seeds (if the variety needs it). Drain.</li>
            <li>
              Spread thickly on damp soil or a hemp/coco mat in a shallow
              tray.
            </li>
            <li>Cover with another tray for 2–4 days — they germinate in dark.</li>
            <li>
              Uncover. Move to bright indirect light. Mist or water from
              below.
            </li>
            <li>
              Harvest with scissors when the first true leaves appear (or the
              cotyledons are full-sized).
            </li>
          </ol>
        </div>
      </section>

      <section className="max-w-5xl mx-auto pb-16">
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {microgreens.map((m) => (
            <li
              key={m.name}
              className="border border-cream-deep rounded-sm p-6 hover:border-moss-soft transition bg-cream"
            >
              <h2 className="font-display text-2xl text-ink">{m.name}</h2>
              <p className="mt-1 font-display italic text-ink-soft text-sm">
                {m.poetic}
              </p>

              <dl className="mt-4 space-y-2 text-sm">
                <Row k="harvest" v={m.daysToHarvest} />
                <Row k="soak" v={m.soak} />
                <Row k="light" v={m.light} />
              </dl>

              <p className="mt-4 text-sm text-ink leading-relaxed">
                {m.notes}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-3xl mx-auto pb-24 text-center">
        <p className="font-display italic text-2xl text-ink mb-6">
          start a tray this week
        </p>
        <a
          href={BUY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 bg-moss text-cream font-display tracking-wide rounded-sm hover:bg-ink transition"
        >
          shop microgreen seeds →
        </a>
        <p className="mt-4 text-xs text-ink-soft/70 italic">
          links out to a curated search.
        </p>
      </section>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-3">
      <dt className="w-16 shrink-0 text-xs uppercase tracking-wider text-moss-soft pt-0.5">
        {k}
      </dt>
      <dd className="text-ink-soft">{v}</dd>
    </div>
  );
}
