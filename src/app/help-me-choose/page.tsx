import { getGardener } from "@/lib/identity";
import { createHelpRequestAction } from "./actions";

export default async function HelpMeChoosePage() {
  const gardener = await getGardener();

  return (
    <div className="px-6 sm:px-10">
      <div className="max-w-2xl mx-auto pt-16 pb-24">
        <p className="text-sm uppercase tracking-[0.25em] text-moss-soft">
          help me choose
        </p>
        <h1 className="mt-4 font-display italic text-5xl text-ink leading-tight">
          tell us, in your own words, what season you&rsquo;re in.
        </h1>
        <p className="mt-6 font-display italic text-xl text-ink-soft leading-snug">
          a real person will write back with one to three plants and a note
          about why.
        </p>

        <form
          action={createHelpRequestAction}
          className="mt-12 flex flex-col gap-6"
        >
          <label className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-wider text-moss-soft">
              your name
            </span>
            <input
              name="gardener_name"
              defaultValue={gardener?.name ?? ""}
              maxLength={40}
              required
              placeholder="june, j.r., honeycomb"
              className="font-display text-xl bg-transparent border-b border-cream-deep focus:border-moss focus:outline-none py-2 placeholder:text-ink-soft/40"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-wider text-moss-soft">
              what you&rsquo;re carrying
            </span>
            <textarea
              name="body"
              required
              rows={8}
              minLength={10}
              maxLength={4000}
              placeholder="last week i finally moved his things out. the house is bigger than i remember. i want something to take care of that won't ask much of me yet, but will be there in the morning."
              className="bg-cream-deep/30 border border-cream-deep focus:border-moss focus:outline-none rounded-sm p-4 leading-relaxed placeholder:text-ink-soft/40 font-display italic text-lg"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-wider text-moss-soft">
              email{" "}
              <span className="lowercase text-ink-soft/60 italic">
                (optional — we&rsquo;ll write when there&rsquo;s a reply)
              </span>
            </span>
            <input
              name="email"
              type="email"
              maxLength={120}
              placeholder="you@somewhere.com"
              className="bg-transparent border-b border-cream-deep focus:border-moss focus:outline-none py-2 placeholder:text-ink-soft/40"
            />
          </label>

          <button
            type="submit"
            className="self-start mt-4 px-8 py-3 bg-moss text-cream font-display tracking-wide text-lg rounded-sm hover:bg-ink transition"
          >
            send it →
          </button>
          <p className="text-xs text-ink-soft/70 italic">
            we read every one. replies usually take a day or two — we&rsquo;re
            slow on purpose.
          </p>
        </form>
      </div>
    </div>
  );
}
