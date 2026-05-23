import Link from "next/link";
import { notFound } from "next/navigation";
import { emotions, emotionBySlug } from "@/lib/emotions";
import { plantsByEmotion, formatPrice } from "@/lib/plants";

export function generateStaticParams() {
  return emotions.map((e) => ({ emotion: e.slug }));
}

export default async function BrowseByEmotion({
  params,
}: {
  params: Promise<{ emotion: string }>;
}) {
  const { emotion: emotionSlug } = await params;
  const emotion = emotionBySlug(emotionSlug);
  if (!emotion) notFound();

  const matches = plantsByEmotion(emotionSlug);

  return (
    <div className="px-6 sm:px-10">
      <section className="max-w-3xl mx-auto pt-12 sm:pt-20 pb-12">
        <Link
          href="/"
          className="text-sm text-ink-soft hover:text-moss transition"
        >
          ← all feelings
        </Link>
        <h1 className="mt-6 font-display italic text-4xl sm:text-6xl leading-tight text-ink">
          {emotion.prompt}
        </h1>
        <p className="mt-6 text-ink-soft text-lg leading-relaxed max-w-2xl">
          {emotion.full}
        </p>
      </section>

      <section className="max-w-5xl mx-auto pb-24">
        {matches.length === 0 ? (
          <p className="text-ink-soft italic">
            no plants tagged here yet. check back as the catalogue grows.
          </p>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/plant/${p.slug}`}
                  className="group block rounded-sm overflow-hidden border border-cream-deep hover:border-moss-soft transition"
                >
                  <div
                    className={`aspect-[4/5] bg-gradient-to-br ${p.hue} relative`}
                  >
                    <div className="absolute inset-0 p-6 flex flex-col justify-end text-cream">
                      <p className="font-display italic text-2xl leading-snug drop-shadow">
                        {p.poemLine}
                      </p>
                    </div>
                  </div>
                  <div className="p-5 bg-cream">
                    <div className="flex items-baseline justify-between gap-3">
                      <h2 className="font-display text-2xl text-ink group-hover:text-moss transition">
                        {p.name}
                      </h2>
                      <span className="text-sm text-ink-soft">
                        {formatPrice(p.priceCents)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs italic text-ink-soft/70">
                      {p.scientific}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
