# Client Onboarding Form

A simple Next.js form for client onboarding using React Hook Form and Zod validation.

## Setup Steps
1. Clone the repo: `git clone <repo-url>`
2. Install dependencies: `npm install`
3. Create `.env` with `NEXT_PUBLIC_ONBOARD_URL=https://example.com/api/onboard`
4. Run dev server: `npm run dev`
5. Open http://localhost:3000

## How RHF + Zod is Wired
- Zod schema defined in `src/lib/schemas.ts` for validation rules.
- In form: `useForm` with `zodResolver(onboardingSchema)` integrates validation.
- Fields use `register` for simple inputs; `Controller` for complex (services, date).
- Errors shown inline via `formState.errors`.
-- Optional: Install `lucide-react` for success/error icons (`npm install lucide-react`).

## Env Var
- `NEXT_PUBLIC_ONBOARD_URL`: API endpoint for POST.

## Assumptions
- Date submitted as YYYY-MM-DD string (converted from Date).
- Budget optional but validated if provided.
- No auth/token for API (add if needed).
- Tailwind for styling; basic UX (focus states via browser/Tailwind defaults).
- Pre-fill only for services (bonus); extend for others if needed.
- Tests use Jest; run with `npm test`.

## Known Gaps
None major; form is fully functional per spec.