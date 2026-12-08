import { ENQUIRIES_EMAIL } from '../data/site.js';

/**
 * The WordPress site posted its forms to admin-ajax.php, which emailed
 * enquiries@incloud-data.com using this template:
 *   "Contact us form:\n\nName: %name%\nEmail: %email%\nMessage: %message%"
 *
 * Without WordPress there is no server, so:
 *  - if VITE_FORM_ENDPOINT is set, the fields are POSTed there as JSON
 *    (works with Formspree, Getform, Web3Forms, a serverless function, ...)
 *  - otherwise the visitor's email app opens with the same template filled in.
 */
export async function sendMessage(fields, { subject = 'Contact Form' } = {}) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  const body = [
    'Contact us form:',
    '',
    ...Object.entries(fields).map(([k, v]) => `${k}: ${v}`),
  ].join('\n');

  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...fields, _subject: subject, message_text: body }),
    });
    if (!res.ok) throw new Error(`Form endpoint answered ${res.status}`);
    return 'sent';
  }

  const href = `mailto:${ENQUIRIES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
  return 'mailto';
}
