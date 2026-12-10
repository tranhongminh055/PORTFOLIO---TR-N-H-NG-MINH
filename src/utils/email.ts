import type { Language } from '../data/types';

export function getGmailComposeUrl(email: string, lang: Language, body = ''): string {
  const subject =
    lang === 'en' ? 'Contact via Portfolio' : 'Liên hệ qua Portfolio';
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email
  )}&su=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ''
  }`;
}

