import Link from "next/link";
import { notFound } from "next/navigation";
import { getCuratorResponse, getHelpRequest } from "@/lib/help";
import { plantBySlug, formatPrice } from "@/lib/plants";
import { timeAgo } from "@/lib/community";

export const dynamic = "force-dynamic";

export default async function HelpRequestStatus({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const req = await getHelpRequest(id);
  if (!req) notFound();

  const resp = await getCuratorResponse(id);

  return (
    <div className="px-6 sm:px-10">
      <div className="max-w-2xl mx-auto pt-16 pb-24">
        <Link
          href="/help-me-choose"
          className="text-sm text-ink-soft hover:text-moss transition"
        >
          ← back
        </Link>

        <section className="mt-8 border-l-2 border-moss-soft/50 pl-5 py-2">
          <p className="text-sm text-ink-soft">
            <span className="italic">{req.gardenerName}</span> wrote ·{" "}
            {timeAgo(req.createdAt)}
          </p>
          <p className="mt-3 text-lg leading-relaxed text-ink whitespace-pre-wrap font-display italic">
            {req.body}
          </p>
        </section>

        {!resp ? (
          <section className="mt-12">
            <h2 className="font-display italic text-3xl text-moss">
              a reply is being tended to.
            </h2>
            <p className="mt-4 text-ink-soft leading-relaxed">
              bookmark this page — when there&rsquo;s a reply it will appear
              here. we&rsquo;re slow on purpose. usually a day or two.
            </p>
            <p className="mt-4 text-xs text-ink-soft/70">
              your reference: <code className="select-all">{req.id}</code>
            </p>
          </section>
        ) : (
          <section className="mt-12">
            <h2 className="font-display italic text-3xl text-moss">
              here&rsquo;s what we&rsquo;d plant.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink whitespace-pre-wrap">
              {resp.note}
            </p>

            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {resp.plantSlugs.map((slug) => {
                const plant = plantBySlug(slug);
                if (!plant) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={`/plant/${plant.slug}`}
                      className={`block rounded-sm overflow-hidden border border-cream-deep hover:border-moss-soft transition group bg-gradient-to-br ${plant.hue}`}
                    >
                      <div className="aspect-[5/3] flex items-end p-5 text-cream">
                        <p className="font-display italic text-xl leading-snug drop-shadow">
                          {plant.poemLine}
                        </p>
                      </div>
                      <div className="p-4 bg-cream flex items-baseline justify-between">
                        <span className="font-display text-xl text-ink group-hover:text-moss transition">
                          {plant.name}
                        </span>
                        <span className="text-sm text-ink-soft">
                          {formatPrice(plant.priceCents)}
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 text-xs text-ink-soft/70 italic">
              replied {timeAgo(resp.createdAt)}.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
