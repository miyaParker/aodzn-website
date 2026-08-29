import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'Abdulazeesolayinka@gmail.com';
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

export async function POST(request: NextRequest) {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return NextResponse.json({ error: 'Email service is not configured.' }, { status: 500 });
  }

  const body = await request.json();
  const { name, email, companyName, address, projectType, message } = body ?? {};

  if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !/\S+@\S+\.\S+/.test(email) || typeof message !== 'string' || !message.trim()) {
    return NextResponse.json({ error: 'Missing or invalid required fields.' }, { status: 400 });
  }

  const escapeHtml = (value: string) =>
    value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char] as string));

  const resend = new Resend(resendApiKey);

  try {
    const { error } = await resend.emails.send({
      from: `AODZN Website <${FROM_EMAIL}>`,
      to: TO_EMAIL,
      replyTo: email,
      subject: `New contact form submission from ${name}`,
      html: `
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${companyName ? `<p><strong>Company:</strong> ${escapeHtml(companyName)}</p>` : ''}
        ${address ? `<p><strong>Address:</strong> ${escapeHtml(address)}</p>` : ''}
        ${projectType ? `<p><strong>Project type:</strong> ${escapeHtml(projectType)}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
      `,
    });

    if (error) {
      return NextResponse.json({ error: 'Failed to send email.' }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 });
  }
}
