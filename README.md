This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

The visual design follows the noteware.dev design system (`nds-theme-flat`) that Invoi uses. Its spec is `.design-system/design.md` in `enoteware/invoi`. The tokens are ported into `src/app/globals.css`, and Inter and JetBrains Mono are self-hosted from `src/app/fonts/` through `next/font/local`.

## Newsletter sign-up

The form in the footer (`https://noteware.dev/#newsletter`) adds the address to a segment in Resend. It needs two environment variables, and shows "Sign-ups aren't working right now" with the contact email until both are set:

- `RESEND_API_KEY`: a Resend key with **Full access**. A key with only sending access can't save contacts.
- `RESEND_NEWSLETTER_SEGMENT_ID`: the ID of the newsletter segment in Resend.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
