"use server";

import { CONTACT_EMAIL } from "./site";

export type NewsletterState = {
  status: "idle" | "success" | "invalid" | "failed";
  message: string;
  /** What the person typed, sent back only when they need to fix or retry it. */
  email: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;

function resend(apiKey: string, method: "POST" | "PATCH", path: string, body?: object) {
  return fetch(`https://api.resend.com${path}`, {
    method,
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
}

/** Adds the address to the newsletter segment in Resend, or puts it back if it unsubscribed before. */
async function addToNewsletter(email: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const segmentId = process.env.RESEND_NEWSLETTER_SEGMENT_ID;
  if (!apiKey || !segmentId) throw new Error("RESEND_API_KEY or RESEND_NEWSLETTER_SEGMENT_ID is not set");

  const contact = `/contacts/${encodeURIComponent(email)}`;

  let saved = await resend(apiKey, "POST", "/contacts", { email, unsubscribed: false });
  // Resend documents this call as create or update. The fallback covers a refusal of a known address.
  if (saved.status === 409) saved = await resend(apiKey, "PATCH", contact, { unsubscribed: false });
  if (!saved.ok) throw new Error(`Resend returned ${saved.status} when saving the contact`);

  const added = await resend(apiKey, "POST", `${contact}/segments/${encodeURIComponent(segmentId)}`);
  if (!added.ok && !/already/i.test(await added.text())) {
    throw new Error(`Resend returned ${added.status} when adding the contact to the segment`);
  }
}

export async function joinNewsletter(_previous: NewsletterState, formData: FormData): Promise<NewsletterState> {
  const field = formData.get("email");
  const email = typeof field === "string" ? field.trim() : "";

  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return { status: "invalid", message: "Enter an email address like name@company.com.", email: email.slice(0, MAX_EMAIL_LENGTH) };
  }

  const failed: NewsletterState = {
    status: "failed",
    message: `Sign-ups aren't working right now. Email ${CONTACT_EMAIL} and we'll add you.`,
    email,
  };

  // People can't see this field, so only a bot fills it in.
  if (formData.get("extra")) return failed;

  try {
    await addToNewsletter(email);
  } catch (error) {
    // Never log the address itself.
    console.error("Newsletter sign-up failed:", error instanceof Error ? error.message : "unknown error");
    return failed;
  }

  return { status: "success", message: "You're on the list. Look for the next issue in your inbox.", email: "" };
}
