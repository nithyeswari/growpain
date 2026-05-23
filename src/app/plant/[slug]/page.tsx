import Link from "next/link";
import { notFound } from "next/navigation";
import { plants, plantBySlug, formatPrice } from "@/lib/plants";
import { emotionBySlug } from "@/lib/emotions";
import BuyButton from "@/components/BuyButton";

export function generateStaticParams() {
  return plants.map((p) => ({ slug: p.slug }));
}

export default async function PlantDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plant = plantBySlug(slug);
  if (!plant) notFound();

  return (
    <div className="px-6 sm:px-10">
      <div className="max-w-5xl mx-auto pt-10 pb-24 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        <div
          className={`aspect-[4/5] rounded-sm bg-gradient-to-br ${plant.hue} relative overflow-hidden`}
        >
          <div className="absolute inset-0 p-8 flex flex-col justify-end text-cream">
            <p className="font-display italic text-3xl leading-snug drop-shadow">
              {plant.poemLine}
            </p>
          </div>
        </div>

        <div>
          <Link
            href="/"
            className="text-sm text-ink-soft hover:text-moss transition"
          >
            ← back to feelings
          </Link>

          <h1 className="mt-4 font-display text-5xl text-ink">{plant.name}</h1>
          <p className="italic text-ink-soft mt-1">{plant.scientific}</p>

          <p className="mt-6 text-lg leading-relaxed text-ink">
            {plant.description}
          </p>

          <div className="mt-8 flex items-baseline gap-4">
            <span className="font-display text-3xl text-moss">
              {formatPrice(plant.priceCents)}
            </span>
            {plant.hasGerminationKit && (
              <span className="text-sm text-clay italic">
                germination kit available
              </span>
            )}
          </div>

          <BuyButton
            slug={plant.slug}
            disabled={!plant.inStock}
            label={
              !plant.inStock
                ? "out of season"
                : plant.hasGerminationKit
                  ? "buy germination kit"
                  : "buy plant"
            }
          />
          <p className="mt-2 text-xs text-ink-soft/70 italic">
            secure checkout via Stripe. card number{" "}
            <code>4242 4242 4242 4242</code> works in test mode.
          </p>

          <div className="mt-12 border-t border-cream-deep pt-8">
            <h3 className="font-display text-2xl text-ink">how to tend</h3>
            <dl className="mt-4 space-y-3 text-ink-soft">
              <div className="flex gap-4">
                <dt className="w-24 text-sm uppercase tracking-wider text-moss-soft pt-1">
                  light
                </dt>
                <dd>{plant.care.light}</dd>
              </div>
              <div className="flex gap-4">
                <dt className="w-24 text-sm uppercase tracking-wider text-moss-soft pt-1">
                  water
                </dt>
                <dd>{plant.care.water}</dd>
              </div>
              <div className="flex gap-4">
                <dt className="w-24 text-sm uppercase tracking-wider text-moss-soft pt-1">
                  patience
                </dt>
                <dd>{plant.care.difficulty}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-10">
            <p className="text-sm text-ink-soft mb-3">tend this for —</p>
            <div className="flex flex-wrap gap-2">
              {plant.emotionSlugs.map((slug) => {
                const e = emotionBySlug(slug);
                if (!e) return null;
                return (
                  <Link
                    key={slug}
                    href={`/browse/${slug}`}
                    className="px-3 py-1 border border-cream-deep rounded-full text-sm italic font-display text-ink-soft hover:text-moss hover:border-moss-soft transition"
                  >
                    {e.prompt}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
