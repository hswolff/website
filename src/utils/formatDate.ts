import { LOCALE } from '@config';

export const formatDate = (
  datetime: string | Date,
  month: 'long' | 'short' = 'long'
) =>
  new Date(datetime).toLocaleDateString(LOCALE, {
    year: 'numeric',
    month,
    day: 'numeric',
  });
