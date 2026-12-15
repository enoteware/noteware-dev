import { moreClients } from "../work";

export function MoreClients() {
  return (
    <section className="border-t py-14 sm:py-20" aria-labelledby="more-clients-heading">
      <div className="max-w-page mx-auto px-[var(--gutter)] grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16">
        <div>
          <h2 id="more-clients-heading" className="section-title !text-[clamp(28px,3.2vw,48px)]">More clients <em>we have worked with.</em></h2>
          <figure className="mt-8">
            <blockquote className="sub">
              &ldquo;They have turned our website into a well-designed platform that our customers feel comfortable browsing.&rdquo;
            </blockquote>
            <figcaption className="mt-3 text-caption text-muted-foreground">
              <span className="font-semibold text-foreground">John Weil</span>, founder of Sand Straw Inc.
            </figcaption>
          </figure>
        </div>
        <ul className="grid sm:grid-cols-2 gap-x-10 content-start">
          {moreClients.map((client) => (
            <li key={client.url} className="border-b">
              <a href={client.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 py-4 font-semibold hover:text-primary transition-colors">
                {client.name}
                <svg className="shrink-0 text-muted-foreground" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
