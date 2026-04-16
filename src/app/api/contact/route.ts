import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

// Zod v4 compatible schema — validate then transform
const ContactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().max(254).trim().email(),
  message: z.string().trim().min(10).max(5000),
  // Honeypot field (should stay empty)
  website: z.string().optional().default('')
});

const TO_EMAIL = 'jadousiri2006@gmail.com';

export async function POST(req: Request) {
  let json: unknown;

  try {
    const raw = (await req.text()).replace(/^\uFEFF/, '').trim();
    if (!raw) {
      return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
    }

    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const parsed = ContactSchema.safeParse(json);
  if (!parsed.success) {
    // Log validation errors in dev to help debug
    console.error('[contact] validation failed:', JSON.stringify(parsed.error.issues));
    return NextResponse.json(
      { ok: false, error: 'invalid_input', details: parsed.error.issues },
      { status: 400 }
    );
  }

  const { name, email, message, website } = parsed.data;

  // If the honeypot is filled, pretend success.
  if (website && website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: false, error: 'missing_resend_key' }, { status: 500 });
  }

  const resend = new Resend(apiKey);

  try {
    const { data, error: sendError } = await resend.emails.send({
      from: 'Nexbuild <onboarding@resend.dev>',
      to: [TO_EMAIL],
      subject: `Nexbuild contact — ${name}`,
      replyTo: email,
      text: `New message from the Nexbuild website contact form.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`
    });

    if (sendError) {
      console.error('[contact] Resend error:', sendError);
      return NextResponse.json({ ok: false, error: 'send_failed', details: sendError }, { status: 502 });
    }

    console.log('[contact] Email sent, id:', data?.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact] Unexpected error:', err);
    return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }
}
