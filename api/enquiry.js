// Vercel serverless function: POST /api/enquiry
import { handleEnquiry } from './_mail.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body;
    const out = await handleEnquiry(body);
    return res.status(out.status).json(out.body);
  } catch (err) {
    console.error('Enquiry email failed:', err);
    return res.status(502).json({ ok: false, error: 'The enquiry could not be sent.' });
  }
}
