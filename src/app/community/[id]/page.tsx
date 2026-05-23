import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, listReplies, timeAgo } from "@/lib/community";
import { getGardener } from "@/lib/identity";
import { createReplyAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function PostDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  const [replies, gardener] = await Promise.all([
    listReplies(id),
    getGardener(),
  ]);

  return (
    <div className="px-6 sm:px-10">
      <div className="max-w-3xl mx-auto pt-12 pb-24">
        <Link
          href="/community"
          className="text-sm text-ink-soft hover:text-moss transition"
        >
          ← back to the garden
        </Link>

        <article className="mt-6">
          <h1 className="font-display text-4xl sm:text-5xl text-ink leading-tight">
            {post.title}
          </h1>
          <p className="mt-3 text-sm text-ink-soft">
            <span className="italic">{post.gardenerName}</span>
            {post.plantName ? ` · ${post.plantName}` : ""} ·{" "}
            {timeAgo(post.createdAt)}
          </p>

          {post.imagePath && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.imagePath}
              alt=""
              className="mt-8 w-full max-h-[28rem] object-cover rounded-sm border border-cream-deep"
            />
          )}

          <p className="mt-8 text-lg leading-relaxed text-ink whitespace-pre-wrap">
            {post.body}
          </p>
        </article>

        <section className="mt-16">
          <h2 className="font-display italic text-2xl text-ink-soft">
            {replies.length === 0
              ? "no replies yet — be the first to tend it"
              : `${replies.length} ${
                  replies.length === 1 ? "reply" : "replies"
                }`}
          </h2>
          <ul className="mt-6 flex flex-col gap-6">
            {replies.map((r) => (
              <li
                key={r.id}
                className="border-l-2 border-moss-soft/50 pl-5 py-1"
              >
                <p className="text-sm text-ink-soft">
                  <span className="italic">{r.gardenerName}</span> ·{" "}
                  {timeAgo(r.createdAt)}
                </p>
                <p className="mt-2 text-ink leading-relaxed whitespace-pre-wrap">
                  {r.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h3 className="font-display text-2xl text-ink">offer a hand</h3>
          <form action={createReplyAction} className="mt-4 flex flex-col gap-4">
            <input type="hidden" name="post_id" value={post.id} />
            <input
              name="gardener_name"
              defaultValue={gardener?.name ?? ""}
              required
              maxLength={40}
              placeholder="your name"
              className="font-display text-lg bg-transparent border-b border-cream-deep focus:border-moss focus:outline-none py-2 placeholder:text-ink-soft/40"
            />
            <textarea
              name="body"
              required
              rows={4}
              maxLength={3000}
              placeholder="what you see, what you'd try first, what worked for yours."
              className="bg-cream-deep/30 border border-cream-deep focus:border-moss focus:outline-none rounded-sm p-4 leading-relaxed placeholder:text-ink-soft/40"
            />
            <button
              type="submit"
              className="self-start px-6 py-2 bg-moss text-cream font-display tracking-wide rounded-sm hover:bg-ink transition"
            >
              send →
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
