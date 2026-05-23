import Link from "next/link";
import { getGardener } from "@/lib/identity";
import { createPostAction } from "../actions";

export default async function NewPostPage() {
  const gardener = await getGardener();

  return (
    <div className="px-6 sm:px-10">
      <div className="max-w-2xl mx-auto pt-16 pb-24">
        <Link
          href="/community"
          className="text-sm text-ink-soft hover:text-moss transition"
        >
          ← back to the garden
        </Link>
        <h1 className="mt-6 font-display italic text-4xl text-ink">
          post a plant
        </h1>
        <p className="mt-3 text-ink-soft">
          a photo helps. a name helps. tell it gently.
        </p>

        <form
          action={createPostAction}
          encType="multipart/form-data"
          className="mt-10 flex flex-col gap-6"
        >
          <label className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-wider text-moss-soft">
              your name in the garden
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
              what plant?{" "}
              <span className="lowercase text-ink-soft/60 italic">
                (optional)
              </span>
            </span>
            <input
              name="plant_name"
              maxLength={80}
              placeholder="snake plant, my grandmother's jasmine, the mystery one in the kitchen"
              className="font-display text-xl bg-transparent border-b border-cream-deep focus:border-moss focus:outline-none py-2 placeholder:text-ink-soft/40"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-wider text-moss-soft">
              a short title
            </span>
            <input
              name="title"
              maxLength={120}
              required
              placeholder="leaves yellowing. is it me?"
              className="font-display text-xl bg-transparent border-b border-cream-deep focus:border-moss focus:outline-none py-2 placeholder:text-ink-soft/40"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-wider text-moss-soft">
              what&rsquo;s happening
            </span>
            <textarea
              name="body"
              required
              rows={6}
              maxLength={4000}
              placeholder="been brown on the tips for a week. it sits by the east window. i water when the top inch dries. tell me what you see."
              className="bg-cream-deep/30 border border-cream-deep focus:border-moss focus:outline-none rounded-sm p-4 leading-relaxed placeholder:text-ink-soft/40"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-wider text-moss-soft">
              a photo{" "}
              <span className="lowercase text-ink-soft/60 italic">
                (jpg / png, up to 5 mb)
              </span>
            </span>
            <input
              name="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="text-sm text-ink-soft file:mr-4 file:px-4 file:py-2 file:bg-cream-deep file:border-0 file:rounded-sm file:font-display file:text-ink hover:file:bg-moss-soft/30"
            />
          </label>

          <button
            type="submit"
            className="self-start mt-4 px-8 py-3 bg-moss text-cream font-display tracking-wide text-lg rounded-sm hover:bg-ink transition"
          >
            put it on the wall →
          </button>
        </form>
      </div>
    </div>
  );
}
