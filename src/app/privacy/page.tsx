import { LegalPage } from "../components/LegalPage";
import { pageMetadata } from "../site";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy policy | noteware.dev",
  description: "What information noteware.dev and the client workspace collect, why, who helps us process it, and how to ask for it or have it deleted.",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="December 24, 2026"
      intro="Noteware Digital Solutions runs noteware.dev and the client workspace at app.noteware.dev. This page says what information we collect, why we need it, and what you can ask us to do with it."
      sections={[
        {
          title: "What we collect",
          items: [
            "Requests: when you use the request form, we get your name, work email, request title, and message.",
            "Newsletter: your email address, if you sign up for our newsletter.",
            "Account details: your name, email address, organization, and sign-in details.",
            "Project content: tasks, comments, files, messages, recordings, proposals, and approvals that you or your team share with us.",
            "Billing records: invoices, payment status, and receipts. Stripe or PayPal collects your card details. We do not receive or store full card numbers.",
            "Signatures: when you sign a proposal, we keep your name, your signature, the time, your IP address, and your browser type as proof of the approval.",
            "Activity: when an invoice or proposal page is viewed, and when an email we sent is delivered, opened, or clicked.",
            "Technical data: IP addresses, browser type, and server logs that keep the service working and safe.",
          ],
        },
        {
          title: "Cookies and tracking",
          paragraphs: [
            "noteware.dev does not use advertising or analytics trackers. The client workspace uses cookies to keep you signed in and to protect your session. It also saves a few choices in your browser, such as light or dark mode and, if you choose to, your signature.",
          ],
        },
        {
          title: "How we use it",
          items: [
            "To answer your request, do the work you hired us for, and support you.",
            "To send project updates, invoices, and account notices.",
            "To send you our newsletter, if you signed up for it. Every issue has a link to unsubscribe.",
            "To keep accounts and records secure.",
            "To meet tax, accounting, and legal duties.",
          ],
        },
        {
          title: "AI tools",
          paragraphs: [
            "We use AI services to help summarize messages, draft updates, read documents, and turn speech into text. These services receive the text, files, or audio needed for that job. They may include OpenAI, Anthropic, Google, xAI, and ElevenLabs.",
          ],
        },
        {
          title: "Google account data",
          paragraphs: [
            "If a Google account is connected, we use Gmail data only to match messages to projects, show them in the workspace, and prepare tasks and replies. We store copies of those messages in the workspace, and our team can export them. The AI services listed above may process that text for this purpose. Our use of information received from Google APIs follows the Google API Services User Data Policy, including the Limited Use requirements. We do not use it for advertising.",
          ],
        },
        {
          title: "Who we share it with",
          paragraphs: [
            "We do not sell your personal information, and we do not share it for advertising. We share it only with companies that help us run the service, with people on your own project, or when the law requires it.",
          ],
          items: [
            "Vercel and Neon: hosting, file storage, and database.",
            "Stack Auth: sign-in.",
            "Stripe, PayPal, and FreshBooks: payments and invoices.",
            "Resend, Google Workspace, Slack, and Telegram: email and messages.",
            "The AI services listed above.",
          ],
        },
        {
          title: "How long we keep it",
          paragraphs: [
            "We keep project and account information while you are a client, and after that for as long as we need it for support, tax, accounting, or legal reasons. You can ask us to delete it sooner. We will tell you if we must keep something.",
            "If you unsubscribe from the newsletter, we stop sending it. We keep your address only so we do not email you again, and you can ask us to delete it.",
          ],
        },
        {
          title: "Your choices",
          paragraphs: [
            "You can ask to see, correct, export, or delete your personal information. Email us from the address you used with us, even if you do not have an account, so we can confirm it is you. We will not treat you differently because you asked.",
          ],
        },
        {
          title: "Children",
          paragraphs: ["Our services are for businesses and organizations. They are not meant for children under 13, and we do not knowingly collect their information."],
        },
        {
          title: "Changes",
          paragraphs: ["If we change this policy, we will update the date at the top. If the change is important, we will also tell clients by email or in the workspace."],
        },
      ]}
    />
  );
}
