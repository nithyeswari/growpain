import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isAdmin } from "@/lib/identity";
import { getHelpRequest, getCuratorResponse } from "@/lib/help";
import { plants } from "@/lib/plants";
import { timeAgo } from "@/lib/community";
import { respondAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function CuratorRespond({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await isAdmin())) redirect("/admin/curator");

  const { id } = await params;
  const req = await getHelpRequest(id);
  if (!req) notFound();
  const existing = await getCuratorResponse(id);

  return (
    <div className="px-6 sm:px-10">
      <div className="max-w-3xl mx-auto pt-12 pb-24">
        <Link
          href="/admin/curator"
          className="text-sm text-ink-soft hover:text-moss transition"
        >
          ← back to queue
        </Link>

        <section className="mt-6 border-l-2 border-moss-soft/50 pl-5 py-2">
          <p className="text-sm text-ink-soft">
            <span className="italic">{req.gardenerName}</span>
            {req.email ? ` · ${req.email}` : ""} · {timeAgo(req.createdAt)}
          </p>
          <p className="mt-3 text-lg leading-relaxed text-ink whitespace-pre-wrap font-display italic">
            {req.body}
          </p>
        </section>

        <form action={respondAction} className="mt-10 flex flex-col gap-6">
          <input type="hidden" name="help_request_id" value={req.id} />
          <label className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-wider text-moss-soft">
              your note
            </span>
            <textarea
              name="note"
              required
              rows={8}
              defaultValue={existing?.note ?? ""}
              maxLength={4000}
              placeholder="speak plainly. say why each one, not what it does."
              className="bg-cream-deep/30 border border-cream-deep focus:border-moss focus:outline-none rounded-sm p-4 leading-relaxed font-display italic text-lg"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-wider text-moss-soft">
              plant slugs (comma-separated, 1–3)
            </span>
            <input
              name="plant_slugs"
              required
              defaultValue={existing?.plantSlugs.join(", ") ?? ""}
              placeholder="e.g. snake-plant, lavender, money-plant"
              className="font-mono text-sm bg-transparent border-b border-cream-deep focus:border-moss focus:outline-none py-2"
            />
            <details className="text-xs text-ink-soft mt-2">
              <summary className="cursor-pointer hover:text-moss">
                available slugs
              </summary>
              <ul className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 font-mono">
                {plants.map((p) => (
                  <li key={p.slug}>{p.slug}</li>
                ))}
              </ul>
            </details>
          </label>

          <button
            type="submit"
            className="self-start mt-2 px-8 py-3 bg-moss text-cream font-display tracking-wide text-lg rounded-sm hover:bg-ink transition"
          >
            {existing ? "update reply" : "send reply →"}
          </button>
        </form>
      </div>
    </div>
  );
}
