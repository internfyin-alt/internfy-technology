# Internfy
Next.js 15 + React 19 + TypeScript + Supabase. Teal/white/black branding with the supplied original logo. This is a functional source-code MVP, not the complete previous enterprise PRD.

## Windows setup (PowerShell)
1. Install Node.js 22 LTS or a compatible newer LTS release. Extract the ZIP, open its `internfy` folder in VS Code, then open a terminal there.
2. Run `npm install` (internet required).
3. Run `Copy-Item .env.example .env.local`.
4. Create a new Supabase project at https://supabase.com/dashboard. In SQL Editor, paste and run all of `supabase/schema.sql` once. Do not run it on an existing production schema.
5. Run `supabase/testimonials.sql` after the base schema to enable client feedback submissions and admin moderation. Existing projects should run this migration once.
6. In project API settings copy the project URL and publishable (or legacy anon) key into `.env.local`. Never use a service-role key there. Set the site URL to your real domain when deploying.
7. In Supabase Auth URL configuration set Site URL to http://localhost:3000 for local testing; enable email/password signups. Keep email confirmation on for production. Configure email delivery as necessary.
8. Run `npm run dev`, open http://localhost:3000. The public landing pages can render without Supabase credentials; forms and workspace require the setup above.
9. Sign up, confirm email if required, log in, and create a workspace.

## Website inquiry admin
After signing up with your own email, use the Supabase SQL Editor as project owner. Replace the example email with your actual verified account:
```sql
insert into public.platform_admins(user_id)
select id from auth.users where email='your-email@example.com'
on conflict do nothing;
```
Sign out and back in, then open Website inquiries in the workspace. The admin role gives access to submitted inquiries and permission to publish portfolio projects. Other tenants' CRM and billing data remain private.

After running `supabase/testimonials.sql`, signed-in platform admins can open **Review testimonials** from the dashboard. Client submissions remain private until approved; approved feedback is displayed on the homepage.

## Completed Projects gallery

Run [supabase/completed-projects.sql](supabase/completed-projects.sql) in the Supabase SQL Editor after the base schema. Sign in as a platform admin and open **Dashboard → Completed Projects**. Enter the project name and category, upload a screenshot, and optionally add a description and live website URL. **Publish project** adds it to the homepage gallery.

## Included
- Responsive public homepage, AI product concept pages, architecture/real-estate BuildFlow AI page, selected project case studies, six solution pages, contact and client feedback forms, metadata, robots and configurable sitemap.
- Supabase email/password signup/login, one isolated owner workspace per account, database RLS.
- CRM lead creation, status editing, follow-up dates, deletion, CSV export and dashboard counts.
- Basic invoice creation, percentage tax calculation, manual payment recording, printable invoice (browser Save as PDF). Invoice numbers are global sequential IDs, not statutory fiscal-year invoice series.
- A real database-trigger automation: new lead creates a follow-up task when enabled. Manual task creation and completion.
- Inquiry capture and restricted admin inbox.
- Client testimonial submissions with publication consent, private pending review and platform-admin approval.

## Verification checklist
Validated with Node.js 22: `npm run typecheck`, production build, and `npm audit --omit=dev` (zero vulnerabilities). Use `npm ci` on Node.js 22 for a reproducible install. Browser UI testing and Supabase execution have not been verified; apply the documented schema/migration and test those integrations before launch.
- Submit a contact form; verify the row in Supabase and the admin inbox.
- Register two accounts and create two workspaces. Verify each sees only its own records; attempt cross-account reads and updates with authenticated API calls and verify RLS blocks them.
- Enable automation and add a lead; confirm the follow-up task appears. Disable it and confirm new leads do not create tasks.
- Create an invoice, view/print it, record a real offline payment, refresh and confirm status.
- Test mobile layout, email confirmation, errors and sign-out.

## Not included / production blockers
No visual workflow builder, scheduled/email/WhatsApp automations, team roles or invitations, full customer/contact CRM, online payment gateway, SaaS subscription enforcement, statutory GST invoicing, multi-line invoices, credit notes, marketing API reporting, project portal, full CMS, pricing checkout, password reset/MFA UI, or full super-admin platform management. Do not represent these features as operational. Public inquiry and testimonial RPCs need CAPTCHA/rate limiting before public deployment. Implement pagination, proper currency rounding and tax compliance, monitoring, recovery, audit logging and legal policies before real business usage. This starter uses simple client-side dashboard data fetching and one workspace per user; it is not load-tested. BuildFlow AI is under development; its listed directions are not yet available features.

## Deploy
Set `NEXT_PUBLIC_SITE_URL` to the public site origin (scheme and hostname) before building. This supplies the canonical URLs, social previews, and entries in `/sitemap.xml`. The sitemap is advertised in `/robots.txt`.

Push source to GitHub (never commit .env.local). Import repository into Vercel, set the same environment variables with the production site URL, run the build, and update Supabase Auth Site URL/redirect settings. Do not launch publicly until the blockers above are addressed.
