# Testora

Timed mock tests with an answer sheet, a running clock and a marked result.

Live: https://testora-evaluator.vercel.app

## What it does

- **Teachers** write questions, mark the right option for each, set the minutes and price, and publish.
- **Students** add a free paper or pay for one, sit it against the clock and get it back marked.
- **No account needed** to try the sample paper on the home page, or the student and teacher demo at `/demo`.
  The demo keeps its data in your browser.

Payments run in Stripe test mode: use card `4242 4242 4242 4242`, any future date and any CVC.

## How it is put together

Next.js 14 (app router), Clerk for sign-in, Prisma on Supabase Postgres, Stripe, Tailwind.

- Papers are marked on the server. The right answers are not sent to the browser while a paper is being sat.
- Server actions check who is asking before they change anything (`src/lib/access.ts`).
- A purchase is recorded only after Stripe confirms the payment for that test, user and amount.
- A scheduled job makes a small database read every three days so the free Supabase project does not pause.

## Run it

```bash
npm install
npx prisma db push
npm run dev
```

Environment variables:

| Name | Needed for |
|---|---|
| `DATABASE_URL`, `DIRECT_DATABASE_URL` | Postgres |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | Sign-in |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY` | Checkout |
| `OPENAI_API_KEY` | Optional. AI drafting and marking of written answers |
| `CRON_SECRET`, `DEMO_*` | Optional. Shared demo accounts and their nightly reset |

Without a working AI key the drafting button is hidden and written answers are left unmarked.

## Tests

```bash
npx tsx --test src/lib/*.test.ts
```
