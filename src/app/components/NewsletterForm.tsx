"use client";

import { useActionState } from "react";
import Link from "next/link";
import { joinNewsletter, type NewsletterState } from "../newsletter-action";

const initialState: NewsletterState = { status: "idle", message: "", email: "" };

export function NewsletterForm() {
  const [state, formAction, pending] = useActionState(joinNewsletter, initialState);
  const needsFix = state.status === "invalid";

  return (
    <form action={formAction} className="relative w-full">
      <label htmlFor="newsletter-email" className="block mb-1.5 font-medium">Email address</label>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          defaultValue={state.email}
          aria-invalid={needsFix || undefined}
          aria-describedby="newsletter-status newsletter-note"
          className="input flex-1 min-w-0"
        />
        <button
          type="submit"
          className="btn btn-primary"
          aria-disabled={pending}
          onClick={(event) => {
            if (pending) event.preventDefault();
          }}
        >
          {pending ? "Signing up" : "Sign up"}
        </button>
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="newsletter-extra">Leave this empty</label>
        <input id="newsletter-extra" name="extra" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p id="newsletter-status" role="status" className={state.message ? "mt-2.5 font-medium" : "sr-only"}>
        {state.message}
      </p>
      <p id="newsletter-note" className="mt-2.5 text-muted-foreground">
        We only use your address to send the newsletter. See our{" "}
        <Link href="/privacy" className="text-foreground underline underline-offset-4">privacy policy</Link>.
      </p>
    </form>
  );
}
