import Link from "next/link";
import { emotions } from "@/lib/emotions";

export default function Home() {
  return (
    <div className="px-6 sm:px-10">
      <section className="max-w-3xl mx-auto pt-16 sm:pt-24 pb-16">
        <p className="text-sm uppercase tracking-[0.25em] text-moss-soft">
          turning unhappiness into plants
        </p>
        <h1 className="mt-6 font-display text-5xl sm:text-7xl leading-[1.05] text-ink">
          what are you{" "}
          <span className="italic text-moss">tending</span> this season?
        </h1>
        <p className="mt-8 font-display italic text-2xl text-ink-soft max-w-2xl leading-snug">
          pick the feeling. we&rsquo;ll find the green thing that knows it.
        </p>
      </section>

      <section className="max-w-4xl mx-auto pb-24">
        <ul className="divide-y divide-cream-deep border-y border-cream-deep">
          {emotions.map((e) => (
            <li key={e.slug}>
              <Link
                href={`/browse/${e.slug}`}
                className="group flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8 py-6 sm:py-7 transition hover:bg-cream-deep/40 -mx-4 px-4 rounded-sm"
              >
                <span className="font-display italic text-3xl sm:text-4xl text-ink group-hover:text-moss transition shrink-0 sm:basis-1/2">
                  {e.prompt}
                </span>
                <span className="text-ink-soft leading-relaxed sm:basis-1/2">
                  {e.full}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <Link
            href="/help-me-choose"
            className="font-display italic text-xl text-moss underline decoration-moss-soft underline-offset-4 hover:decoration-moss"
          >
            or describe it in your own words →
          </Link>
        </div>
      </section>
    </div>
  );
}
