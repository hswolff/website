import { LOCALE } from '@config';

// Article dates have no time, so they are midnight UTC and must be shown in UTC
export const formatDate = (datetime: string | Date, timeZone = 'UTC') =>
  new Date(datetime).toLocaleDateString(LOCALE, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone,
  });
