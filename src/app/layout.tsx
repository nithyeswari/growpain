import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Lora } from "next/font/google";
import Link from "next/link";
import { getGardener } from "@/lib/identity";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GrowPain — turning unhappiness into plants",
  description:
    "An emotion-first plant marketplace. Pain composts. Heartbreak roots. What you tend becomes what you keep.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#2f4a3a",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gardener = await getGardener();
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen">
        <header className="px-6 sm:px-10 py-6 flex items-center justify-between gap-6">
          <Link
            href="/"
            className="font-display text-2xl tracking-wide text-moss"
          >
            <span className="italic">grow</span>pain
          </Link>
          <nav className="flex items-center gap-4 sm:gap-6 text-sm text-ink-soft">
            <Link href="/" className="hover:text-moss transition">
              browse
            </Link>
            <Link href="/community" className="hover:text-moss transition">
              the garden
            </Link>
            <Link
              href="/help-me-choose"
              className="hover:text-moss transition hidden sm:inline"
            >
              help me choose
            </Link>
            <Link
              href="/name-yourself"
              className="font-display italic text-moss hover:text-ink transition"
            >
              {gardener?.name ? gardener.name : "name yourself"}
            </Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="px-6 sm:px-10 py-16 mt-24 border-t border-cream-deep">
          <p className="font-display italic text-xl text-ink-soft max-w-xl leading-relaxed">
            pain composts. heartbreak roots.
            <br />
            what you tend becomes what you keep.
          </p>
          <p className="mt-8 text-xs text-ink-soft/70">
            © {new Date().getFullYear()} GrowPain. tend slowly.
          </p>
        </footer>
      </body>
    </html>
  );
}
