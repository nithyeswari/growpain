import { redirect } from "next/navigation";
import { getGardener, upsertGardener } from "@/lib/identity";

export default async function NameYourself({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const gardener = await getGardener();

  async function save(formData: FormData) {
    "use server";
    const name = String(formData.get("name") ?? "");
    const dest = String(formData.get("next") ?? "/community");
    await upsertGardener(name);
    redirect(dest);
  }

  return (
    <div className="px-6 sm:px-10">
      <div className="max-w-xl mx-auto pt-20 pb-24">
        <h1 className="font-display italic text-5xl text-ink">
          what should we call you in the garden?
        </h1>
        <p className="mt-6 text-ink-soft leading-relaxed">
          a name, an initial, anything. just so the garden knows who&rsquo;s
          tending. you can change it later.
        </p>
        <form action={save} className="mt-10 flex flex-col gap-4">
          <input
            name="name"
            defaultValue={gardener?.name ?? ""}
            placeholder="e.g. june, or j.r., or honeycomb"
            maxLength={40}
            required
            className="font-display text-2xl bg-transparent border-b border-cream-deep focus:border-moss focus:outline-none py-3 placeholder:text-ink-soft/50"
          />
          <input type="hidden" name="next" value={next ?? "/community"} />
          <button
            type="submit"
            className="self-start mt-4 px-8 py-3 bg-moss text-cream font-display tracking-wide text-lg rounded-sm hover:bg-ink transition"
          >
            into the garden →
          </button>
        </form>
      </div>
    </div>
  );
}
