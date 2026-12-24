import type { Metadata } from "next";
import Link from "next/link";
import { FloatingNav } from "./components/FloatingNav";
import { SiteFooter } from "./components/SiteFooter";

export const metadata: Metadata = { title: "Page not found | noteware.dev" };

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <a href="#main" className="skip-link">Skip to content</a>
      <FloatingNav />
      <main id="main" className="flex-1 w-full pt-16 grid place-items-center">
        <div className="max-w-page mx-auto px-[var(--gutter)] py-20 text-center">
          <p className="eyebrow">Error 404</p>
          <h1 className="section-title mt-3 mb-4">This page is <em>not here.</em></h1>
          <p className="sub mb-7">The link may be old, or the address may have a typo.</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <Link href="/" className="btn btn-primary">Go to the home page</Link>
            <Link href="/#portfolio" className="btn btn-ghost">See our work</Link>
          </div>
        </div>
      </main>
      <SiteFooter newsletter={false} />
    </div>
  );
}
