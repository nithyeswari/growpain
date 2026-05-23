import Link from "next/link";
import { isAdmin } from "@/lib/identity";
import { listPendingHelp, listAnsweredHelp } from "@/lib/help";
import { timeAgo } from "@/lib/community";
import { adminLoginAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function CuratorConsole() {
  if (!(await isAdmin())) {
    const configured = Boolean(process.env.ADMIN_PASSWORD);
    return (
      <div className="px-6 sm:px-10">
        <div className="max-w-md mx-auto pt-24 pb-24">
          <h1 className="font-display italic text-4xl text-ink">
            curator console
          </h1>
          <p className="mt-4 text-ink-soft">
            for the person who answers &ldquo;help me choose&rdquo; requests.
          </p>
          {!configured && (
            <p className="mt-6 text-sm text-clay italic">
              set <code>ADMIN_PASSWORD</code> in <code>.env.local</code> and
              restart the dev server before signing in.
            </p>
          )}
          <form action={adminLoginAction} className="mt-8 flex flex-col gap-4">
            <input
              name="password"
              type="password"
              required
              autoFocus
              placeholder="password"
              className="bg-transparent border-b border-cream-deep focus:border-moss focus:outline-none py-2"
            />
            <button
              type="submit"
              className="self-start px-6 py-2 bg-moss text-cream font-display tracking-wide rounded-sm hover:bg-ink transition"
            >
              sign in
            </button>
          </form>
        </div>
      </div>
    );
  }

  const [pending, recent] = await Promise.all([
    listPendingHelp(),
    listAnsweredHelp(10),
  ]);

  return (
    <div className="px-6 sm:px-10">
      <div className="max-w-3xl mx-auto pt-12 pb-24">
        <h1 className="font-display italic text-4xl text-ink">
          curator console
        </h1>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-moss">
            waiting on you ({pending.length})
          </h2>
          {pending.length === 0 ? (
            <p className="mt-4 text-ink-soft italic">
              all caught up. nothing in the queue.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-cream-deep border-y border-cream-deep">
              {pending.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/admin/curator/${r.id}`}
                    className="block py-5 hover:bg-cream-deep/40 -mx-4 px-4 rounded-sm transition"
                  >
                    <p className="text-sm text-ink-soft">
                      <span className="italic">{r.gardenerName}</span> ·{" "}
                      {timeAgo(r.createdAt)}
                      {r.email ? ` · ${r.email}` : ""}
                    </p>
                    <p className="mt-2 text-ink line-clamp-2 font-display italic">
                      {r.body}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl text-moss-soft">
            recently answered
          </h2>
          {recent.length === 0 ? (
            <p className="mt-4 text-ink-soft italic">none yet.</p>
          ) : (
            <ul className="mt-4 flex flex-col gap-2">
              {recent.map((r) => (
                <li key={r.id} className="text-sm text-ink-soft">
                  <Link
                    href={`/help-me-choose/${r.id}`}
                    className="hover:text-moss"
                  >
                    <span className="italic">{r.gardenerName}</span> ·{" "}
                    {timeAgo(r.createdAt)}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
