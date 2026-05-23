import Link from "next/link";
import { listPosts, timeAgo } from "@/lib/community";

export const dynamic = "force-dynamic";

export default async function CommunityPage() {
  const posts = await listPosts();

  return (
    <div className="px-6 sm:px-10">
      <section className="max-w-3xl mx-auto pt-16 pb-10">
        <p className="text-sm uppercase tracking-[0.25em] text-moss-soft">
          the garden
        </p>
        <h1 className="mt-4 font-display text-5xl text-ink">
          where we tend{" "}
          <span className="italic text-moss">together</span>.
        </h1>
        <p className="mt-6 font-display italic text-xl text-ink-soft max-w-2xl leading-snug">
          post a photo of your plant. name what&rsquo;s worrying you. someone
          here has met that yellow leaf before.
        </p>
        <div className="mt-8">
          <Link
            href="/community/new"
            className="inline-block px-6 py-3 bg-moss text-cream font-display tracking-wide rounded-sm hover:bg-ink transition"
          >
            post a plant →
          </Link>
        </div>
      </section>

      <section className="max-w-3xl mx-auto pb-24">
        {posts.length === 0 ? (
          <p className="font-display italic text-xl text-ink-soft mt-12">
            no one has posted yet. be the first to put a green thing on the
            wall.
          </p>
        ) : (
          <ul className="divide-y divide-cream-deep border-y border-cream-deep">
            {posts.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/community/${p.id}`}
                  className="flex gap-5 py-6 hover:bg-cream-deep/40 -mx-4 px-4 rounded-sm transition group"
                >
                  {p.imagePath ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.imagePath}
                      alt=""
                      className="w-24 h-24 object-cover rounded-sm border border-cream-deep shrink-0"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-sm bg-gradient-to-br from-emerald-200 to-emerald-400 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <h2 className="font-display text-2xl text-ink group-hover:text-moss transition">
                      {p.title}
                    </h2>
                    <p className="mt-1 text-sm text-ink-soft">
                      <span className="italic">{p.gardenerName}</span>
                      {p.plantName ? ` · ${p.plantName}` : ""} ·{" "}
                      {timeAgo(p.createdAt)}
                      {p.replyCount
                        ? ` · ${p.replyCount} repl${p.replyCount === 1 ? "y" : "ies"}`
                        : ""}
                    </p>
                    <p className="mt-2 text-ink-soft line-clamp-2">{p.body}</p>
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
