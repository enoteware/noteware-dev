import { LegalPage } from "../components/LegalPage";
import { pageMetadata } from "../site";

export const metadata = pageMetadata({
  path: "/terms",
  title: "Terms of use | noteware.dev",
  description: "The rules for using noteware.dev and the client workspace at app.noteware.dev.",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      updated="December 15, 2026"
      intro="These terms cover noteware.dev and the client workspace at app.noteware.dev, both run by Noteware Digital Solutions. By using them, you agree to these terms."
      sections={[
        {
          title: "Your signed agreement comes first",
          paragraphs: ["If you have a signed proposal, estimate, or service agreement with us, it controls the work, the price, and who owns the results. If it conflicts with this page, the signed document wins."],
        },
        {
          title: "Your account",
          items: [
            "Keep your sign-in details private.",
            "Give access only to people who should see your project.",
            "Tell us quickly if you think someone else used your account.",
          ],
        },
        {
          title: "Fair use",
          paragraphs: ["Please do not:"],
          items: [
            "Break the law or the rights of others.",
            "Try to reach data or accounts that are not yours.",
            "Upload harmful software, or overload or disrupt the service.",
          ],
        },
        {
          title: "Your content",
          paragraphs: ["You keep ownership of the files and information you share. You allow us to store, copy, and use them to do your work and run the workspace. Please share only material you have the right to share."],
        },
        {
          title: "Our content",
          paragraphs: ["The design, text, and software of these sites belong to us or to the people who license them to us. Client names and logos belong to their owners."],
        },
        {
          title: "Payments",
          paragraphs: ["Invoices show the amount and the due date. Stripe and PayPal process online payments under their own terms."],
        },
        {
          title: "Other services",
          paragraphs: ["The sites link to and work with services run by other companies. Those companies are responsible for their own services."],
        },
        {
          title: "No guarantee",
          paragraphs: ["We work to keep the sites available and correct, but we provide them “as is” and cannot promise that they will never have errors or downtime."],
        },
        {
          title: "Limit of liability",
          paragraphs: ["As far as the law allows, we are not responsible for indirect losses, such as lost profit or lost data, that come from using these sites. Nothing here limits a right that the law does not let you give up."],
        },
        {
          title: "Ending access",
          paragraphs: ["You can stop using the workspace at any time. We may suspend an account that breaks these terms or puts others at risk. You can ask us for a copy of your project files."],
        },
        {
          title: "Law",
          paragraphs: ["California law applies to these terms. Courts in San Diego County, California, handle any dispute we cannot settle together."],
        },
        {
          title: "Changes",
          paragraphs: ["If we change these terms, we will update the date at the top. If the change is important, we will also tell clients by email or in the workspace."],
        },
      ]}
    />
  );
}
