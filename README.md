# website for hswolff.com

It's my website and I'll code if I want to, code if I want to, deploy if I want to.

## Contact form

The contact form is an Astro Action (`src/actions/index.ts`) that sends email through [Resend](https://resend.com). It reports an error to visitors until these environment variables are set:

- `RESEND_API_KEY`: Resend API key
- `CONTACT_TO_EMAIL`: where messages are delivered
- `CONTACT_FROM_EMAIL`: sender address, on a domain verified in Resend
