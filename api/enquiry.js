/**
 * Optional server-side delivery for the enquiry form.
 *
 * Configure one of these in the Vercel project environment:
 *   ENQUIRY_WEBHOOK_URL  - forwards the enquiry as JSON (Zapier, Make, Formspree, your own API)
 *   RESEND_API_KEY + ENQUIRY_TO (+ optional ENQUIRY_FROM) - emails the enquiry through Resend
 *
 * With neither configured, the endpoint returns 503 and the website offers WhatsApp/email instead.
 */

const LIMITS = {
  name: 80,
  phone: 20,
  email: 120,
  eventType: 80,
  eventDate: 20,
  guests: 5,
  message: 1200,
};

const PHONE = /^\+?\d{8,15}$/;
const GUESTS = /^[1-9]\d{0,4}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value, max) {
  return typeof value === 'string'
    ? value
        .trim()
        .replace(/[\r\n]+/g, ' ')
        .slice(0, max)
    : '';
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  let data = req.body;
  if (typeof data === 'string') {
    try {
      data = JSON.parse(data);
    } catch {
      return res.status(400).json({ error: 'Invalid request body.' });
    }
  }
  if (!data || typeof data !== 'object') {
    return res.status(400).json({ error: 'Invalid request body.' });
  }

  // Bots that fill the hidden field get a successful-looking response and no email.
  if (data.website) return res.status(200).json({ ok: true });

  const values = {
    name: text(data.name, LIMITS.name),
    phone: text(data.phone, LIMITS.phone),
    email: text(data.email, LIMITS.email),
    eventType: text(data.eventType, LIMITS.eventType),
    eventDate: text(data.eventDate, LIMITS.eventDate),
    guests: text(data.guests, LIMITS.guests),
    message: text(data.message, LIMITS.message),
  };

  if (!values.name) return res.status(422).json({ error: 'Enter your name.' });
  if (!PHONE.test(values.phone)) return res.status(422).json({ error: 'Enter a valid phone number.' });
  if (!values.eventType) return res.status(422).json({ error: 'Choose an event type.' });
  if (!GUESTS.test(values.guests)) return res.status(422).json({ error: 'Enter the number of guests as digits.' });
  if (values.email && !EMAIL.test(values.email)) {
    return res.status(422).json({ error: 'Enter a valid email address.' });
  }

  const payload = { ...values, submittedAt: new Date().toISOString() };

  if (process.env.ENQUIRY_WEBHOOK_URL) {
    try {
      const response = await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
      return res.status(200).json({ ok: true });
    } catch (error) {
      console.error('Enquiry webhook failed:', error);
      return res.status(502).json({ error: 'The enquiry service is unavailable. Please use WhatsApp or email.' });
    }
  }

  if (process.env.RESEND_API_KEY) {
    const to = process.env.ENQUIRY_TO;
    if (!to) {
      return res.status(503).json({ error: 'Enquiry email is not configured. Please use WhatsApp or email.' });
    }

    const body = [
      'New catering enquiry',
      '',
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      values.email && `Email: ${values.email}`,
      `Event type: ${values.eventType}`,
      values.eventDate && `Event date: ${values.eventDate}`,
      `Guests: ${values.guests}`,
      values.message && `Notes: ${values.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM || 'Sankar Catering <onboarding@resend.dev>',
          to: [to],
          reply_to: values.email || undefined,
          subject: `Catering enquiry: ${values.eventType}`,
          text: body,
        }),
      });
      if (!response.ok) throw new Error(await response.text());
      return res.status(200).json({ ok: true });
    } catch (error) {
      console.error('Resend request failed:', error);
      return res.status(502).json({ error: 'The enquiry service is unavailable. Please use WhatsApp or email.' });
    }
  }

  return res.status(503).json({ error: 'Direct sending is not configured. Please use WhatsApp or email.' });
};
