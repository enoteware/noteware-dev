import { LegalPage } from "../components/LegalPage";
import { pageMetadata } from "../site";

export const metadata = pageMetadata({
  path: "/accessibility",
  title: "Accessibility | noteware.dev",
  description: "How we work to make noteware.dev and the client workspace usable for everyone, and how to report a problem.",
});

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility"
      updated="December 15, 2026"
      intro="We want everyone to be able to use noteware.dev and the client workspace at app.noteware.dev."
      sections={[
        {
          title: "Our goal",
          paragraphs: ["We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. We have not had a full independent audit, so you may still find problems."],
        },
        {
          title: "What we do",
          items: [
            "Build pages that work with a keyboard and have clear focus marks.",
            "Use headings, labels, and text descriptions that screen readers can use.",
            "Check color contrast in light and dark mode.",
            "Reduce motion when your device asks for it.",
          ],
        },
        {
          title: "Tell us about a problem",
          paragraphs: ["If something does not work for you, email us. Please tell us the page address and what went wrong. We will help you get what you need and work on a fix."],
        },
      ]}
    />
  );
}
