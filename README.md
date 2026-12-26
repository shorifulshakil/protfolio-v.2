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

## Contact form email

The contact form sends messages to `CONTACT_EMAIL` using [Resend](https://resend.com/).

1. Create a Resend account and API key.
2. Copy `.env.example` to `.env.local` and replace `RESEND_API_KEY` with your key.
3. Check that `CONTACT_EMAIL` is the inbox where you want to receive messages.
4. Resend's `onboarding@resend.dev` sender is for testing and only delivers to the email address associated with your Resend account. To send to other recipients or use the form in production, verify a domain in Resend and set `CONTACT_FROM_EMAIL` to an address on that domain.
5. Restart the development server after editing `.env.local`. For deployment, add the same variables in your hosting provider's environment settings and redeploy.

The sender's email address is set as the reply-to address, so you can reply directly to received messages.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
