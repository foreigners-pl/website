import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { readFileSync } from 'fs';
import { join } from 'path';
import { employeeCountOptions, companyAssistanceOptions } from '@/lib/content/company-enquiry';

let RESEND_API_KEY_CACHED: string | undefined;

function getEnvValue(key: string): string | undefined {
  try {
    const envPath = join(process.cwd(), '.env.local');
    const envContent = readFileSync(envPath, 'utf-8');
    const match = envContent.match(new RegExp(`^${key}=(.+)$`, 'm'));
    return match?.[1]?.trim();
  } catch {
    return undefined;
  }
}

function getResendApiKey(): string | undefined {
  if (RESEND_API_KEY_CACHED) return RESEND_API_KEY_CACHED;
  RESEND_API_KEY_CACHED = getEnvValue('RESEND_API_KEY') || process.env.RESEND_API_KEY;
  return RESEND_API_KEY_CACHED;
}


// Company-specific validation, escaping and delivery confirmation.
// The existing individual enquiry contract stays unchanged.
const escapedEntities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, ch => escapedEntities[ch] ?? ch);
function field(value: unknown, max: number) {
  return typeof value === 'string' && value.length <= max ? value.trim() : '';
}
async function sendCompanyEnquiry(resend: Resend, input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return NextResponse.json({ error: 'Invalid company enquiry' }, { status: 400 });
  }
  const f = input as Record<string, unknown>;
  const name = field(f.name, 100), company = field(f.company, 160), location = field(f.location, 100);
  const count = field(f.employeeCount, 30), assistance = field(f.assistance, 100);
  const email = field(f.email, 254), comments = field(f.comments, 1000);
  const validCount = (employeeCountOptions as readonly string[]).includes(count);
  const validAssistance = (companyAssistanceOptions as readonly string[]).includes(assistance);
  if (!name || !company || !location || !validCount || !validAssistance || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid or missing company enquiry details' }, { status: 400 });
  }
  const details = [['Contact name', name], ['Company', company], ['Company location', location], ['Employees needing help', count], ['Type of assistance', assistance], ['Work email', email], ['Additional details', comments || 'Not provided']];
  const html = '<h2>New company immigration enquiry</h2>' + details.map(([label,value]) => '<p><strong>' + escapeHtml(label) + ':</strong> ' + escapeHtml(value).replace(/\n/g,'<br />') + '</p>').join('');
  const result = await resend.emails.send({
    from: 'Website Questionnaire <noreply@foreigners.pl>',
    to: 'connect@foreigners.pl',
    replyTo: email,
    subject: 'Company enquiry: ' + company.replace(/[\r\n]+/g,' ') + ' — ' + assistance,
    html,
  });
  if (result.error || !result.data?.id) return NextResponse.json({ error: 'Email provider did not accept the enquiry' }, { status: 502 });
  return NextResponse.json({ success: true, id: result.data.id });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, service, subservice, location, processStatus, timeline, comments } = body;

    const resendKey = getResendApiKey();
    if (!resendKey) {
      return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
    }

    const resend = new Resend(resendKey);
    if (body.companyEnquiry !== undefined) return await sendCompanyEnquiry(resend, body.companyEnquiry);

    const serviceLine = subservice && subservice !== 'Other'
      ? `${service} — ${subservice}`
      : service;

    const emailBody = `
      <h2>New Questionnaire Submission</h2>
      <p><strong>From:</strong> ${name || 'Not provided'} &lt;${email || 'No email'}&gt;</p>
      <p><strong>Service:</strong> ${serviceLine}</p>
      <p><strong>Location:</strong> ${location}</p>
      <p><strong>Status:</strong> ${processStatus}</p>
      <p><strong>Timeline:</strong> ${timeline}</p>
      ${comments ? `<p><strong>Comments:</strong> ${comments}</p>` : ''}
      <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;" />
      <p style="color: #666; font-size: 12px;"><strong>Tip:</strong> Just hit Reply — your response will go directly to ${email || 'the sender'}.</p>
    `;

    const result = await resend.emails.send({
      from: 'Website Questionnaire <noreply@foreigners.pl>',
      to: 'connect@foreigners.pl',
      replyTo: email || undefined,
      subject: `New Lead: ${name || 'Anonymous'} — ${serviceLine}`,
      html: emailBody,
    });

    return NextResponse.json({ success: true, id: result.data?.id });
  } catch (error) {
    console.error('Questionnaire email error:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
