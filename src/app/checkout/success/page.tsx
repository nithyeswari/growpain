import Link from "next/link";

export default async function CheckoutSuccess({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  return (
    <div className="px-6 sm:px-10">
      <div className="max-w-2xl mx-auto pt-24 pb-24 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-moss-soft">
          received with care
        </p>
        <h1 className="mt-6 font-display italic text-5xl text-ink">
          something green is on its way.
        </h1>
        <p className="mt-6 text-ink-soft text-lg leading-relaxed">
          we&rsquo;ll write to you when it ships. tend slowly. nothing here is
          in a hurry.
        </p>
        {session_id && (
          <p className="mt-6 text-xs text-ink-soft/60">
            order reference: <code>{session_id}</code>
          </p>
        )}
        <Link
          href="/"
          className="inline-block mt-10 font-display italic text-xl text-moss underline decoration-moss-soft underline-offset-4 hover:decoration-moss"
        >
          back to the garden →
        </Link>
      </div>
    </div>
  );
}
