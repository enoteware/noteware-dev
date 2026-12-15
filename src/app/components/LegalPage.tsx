import { FloatingNav } from "./FloatingNav";
import { SiteFooter } from "./SiteFooter";
import { CONTACT_EMAIL } from "../site";

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export function LegalPage({ title, updated, intro, sections }: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <a href="#main" className="skip-link">Skip to content</a>
      <FloatingNav />
      <main id="main" className="flex-1 w-full pt-16">
        <article className="max-w-[46rem] mx-auto px-[var(--gutter)] py-14 sm:py-20">
          <h1 className="text-[2.25rem] sm:text-[3rem] leading-[1.1] font-bold tracking-tight">{title}</h1>
          <p className="mt-3 text-muted-foreground">Last updated {updated}</p>
          <p className="mt-8 text-[1.125rem] leading-relaxed">{intro}</p>
          {sections.map((section) => (
            <section key={section.title} className="mt-10 space-y-4 leading-relaxed">
              <h2 className="text-[1.375rem] leading-snug font-semibold tracking-tight">{section.title}</h2>
              {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
              {section.items && (
                <ul className="list-disc pl-5 space-y-2">
                  {section.items.map((text) => <li key={text}>{text}</li>)}
                </ul>
              )}
            </section>
          ))}
          <section className="mt-10 space-y-4 leading-relaxed">
            <h2 className="text-[1.375rem] leading-snug font-semibold tracking-tight">Contact us</h2>
            <p>
              Noteware Digital Solutions, San Diego, California. Email{" "}
              <a className="text-primary underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
