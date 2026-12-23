import { ActionError, defineAction } from 'astro:actions';
import {
  CONTACT_FROM_EMAIL,
  CONTACT_TO_EMAIL,
  RESEND_API_KEY,
} from 'astro:env/server';
import { z } from 'astro/zod';

const SEND_FAILED = 'Your message could not be sent. Please try again later.';

export const server = {
  contact: defineAction({
    accept: 'form',
    input: z.object({
      name: z.string().trim().min(1, 'Please enter your name.').max(100),
      email: z.email('Please enter a valid email address.').max(254),
      message: z.string().trim().min(1, 'Please enter a message.').max(5000),
      // Honeypot: hidden from people, so only bots fill it in
      website: z.string().optional(),
    }),
    handler: async ({ name, email, message, website }) => {
      if (website) return { sent: true };

      if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
        console.error(
          'Contact form: RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL must all be set.'
        );
        throw new ActionError({
          code: 'INTERNAL_SERVER_ERROR',
          message: SEND_FAILED,
        });
      }

      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL,
          to: [CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `Website message from ${name.replace(/\s+/g, ' ')}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
        signal: AbortSignal.timeout(8000),
      }).catch((error: unknown) => {
        console.error('Contact form: could not reach Resend.', error);
        return null;
      });

      if (!response?.ok) {
        if (response) {
          console.error(
            `Contact form: Resend returned ${response.status}.`,
            await response.text()
          );
        }
        throw new ActionError({ code: 'BAD_GATEWAY', message: SEND_FAILED });
      }

      return { sent: true };
    },
  }),
};
