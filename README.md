# website for hswolff.com

It's my website and I'll code if I want to, code if I want to, deploy if I want to.

## Contact form

The contact form is an Astro Action (`src/actions/index.ts`) that sends email through [Resend](https://resend.com). It reports an error to visitors until these environment variables are set:

- `RESEND_API_KEY`: Resend API key
- `CONTACT_TO_EMAIL`: where messages are delivered
- `CONTACT_FROM_EMAIL`: sender address, on a domain verified in Resend

## Notes

The short posts on the homepage and at `/notes/` come from two places:

- **Bluesky:** every build fetches posts from the account in `BLUESKY` (`src/config.ts`), leaving out replies and reposts. If Bluesky can't be reached the build fails, so the previous deployment stays live.
- **This repo:** Markdown files in `src/content/notes/`. Run `pnpm new-note "Your note"`, or copy `_template.md`. To add a link card, pass a URL and title: `pnpm new-note "Your note" https://example.com/ "Page title"`.

A Vercel Cron Job (`vercel.json`) calls `/api/refresh` once a day, which starts a new build so new Bluesky posts show up. It needs these environment variables:

- `DEPLOY_HOOK_URL`: a deploy hook for the production branch (Vercel project settings, Git)
- `CRON_SECRET`: a long random string; Vercel sends it with each cron request
