import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terracotta pots — GrowPain",
  description:
    "How to choose a terracotta pot by size. From propagation thimbles to full-size tree vessels.",
};

const BUY_URL =
  "https://www.amazon.com/s?k=terracotta+pot";

type Size = {
  label: string;
  poetic: string;
  uses: string;
};

const sizes: Size[] = [
  {
    label: "2–4 inch",
    poetic: "for what's just beginning",
    uses: "Tiny succulents, cuttings, seedlings, starter herbs. Windowsill propagation.",
  },
  {
    label: "6 inch",
    poetic: "for small steady company",
    uses: "Small houseplants — peperomia, baby pothos, small African violets, single herb plants. Easy to move, fits most trays.",
  },
  {
    label: "8–10 inch",
    poetic: "for the ones taking root",
    uses: "Medium houseplants — snake plant pups, medium philodendrons, small roses, container salads, grouped herbs.",
  },
  {
    label: "12–14 inch",
    poetic: "for the ones settling in",
    uses: "Established houseplants and smaller shrubs — citrus babies, larger ferns, compact tomatoes.",
  },
  {
    label: "16–20 inch",
    poetic: "for the centrepiece",
    uses: "Focal plants, small trees, patio specimens — olive trees, hydrangeas, ornamental grasses.",
  },
  {
    label: '24" and larger',
    poetic: "for the ones that won't be moved",
    uses: "Full-size trees, immediate focal points. Heavy when filled — may need supports or casters.",
  },
];

export default function PotsPage() {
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
          terracotta, in every size of patience
        </h1>
        <p className="mt-6 text-ink-soft text-lg leading-relaxed">
          Pots are measured across the rim. A seedling thimble at two inches.
          A tree vessel at twenty-four. The right size is the one your plant
          hasn&apos;t outgrown yet — and the one you can still bear to lift.
        </p>
      </section>

      <section className="max-w-4xl mx-auto pb-16">
        <ul className="divide-y divide-cream-deep border-y border-cream-deep">
          {sizes.map((s) => (
            <li
              key={s.label}
              className="py-6 grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-2 sm:gap-8"
            >
              <div>
                <p className="font-display text-2xl text-moss">{s.label}</p>
                <p className="font-display italic text-ink-soft text-sm mt-1">
                  {s.poetic}
                </p>
              </div>
              <p className="text-ink leading-relaxed">{s.uses}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-3xl mx-auto pb-24 text-center">
        <p className="font-display italic text-2xl text-ink mb-6">
          ready to repot?
        </p>
        <a
          href={BUY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 bg-moss text-cream font-display tracking-wide rounded-sm hover:bg-ink transition"
        >
          shop terracotta pots →
        </a>
        <p className="mt-4 text-xs text-ink-soft/70 italic">
          links out to a curated search. we don&apos;t sell pots ourselves —
          yet.
        </p>
      </section>
    </div>
  );
}
