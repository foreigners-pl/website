import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { readEnquiryJson, EnquiryInputError, enquiryEscape as escapeHtml, enquiryText as field } from '@/lib/enquiry-input';
import { employeeCountOptions, companyAssistanceOptions } from '@/lib/content/company-enquiry';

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
    const body = await readEnquiryJson(request);
    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
    }

    const resend = new Resend(resendKey);
    if (body.companyEnquiry !== undefined) return await sendCompanyEnquiry(resend, body.companyEnquiry);

    const name=field(body.name,120), email=field(body.email,254), service=field(body.service,150);
    const subservice=field(body.subservice,150),location=field(body.location,150);
    const processStatus=field(body.processStatus,150),timeline=field(body.timeline,150),comments=field(body.comments,4000);
    if(!name||!service||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      return NextResponse.json({error:'Enter a valid name, email and service'},{status:400});
    }
    const serviceLine=subservice&&subservice!=='Other'?`${service} — ${subservice}`:service;
    const fields=[['From',name+' <'+email+'>'],['Service',serviceLine],['Location',location],['Status',processStatus],['Timeline',timeline],['Comments',comments]];
    const emailBody='<h2>New Questionnaire Submission</h2>'+fields.filter(([,value])=>value).map(([label,value])=>'<p><strong>'+label+':</strong> '+escapeHtml(value).replace(/\n/g,'<br />')+'</p>').join('');

    const result = await resend.emails.send({
      from: 'Website Questionnaire <noreply@foreigners.pl>',
      to: 'connect@foreigners.pl',
      replyTo: email || undefined,
      subject: ('New Lead: '+name+' — '+serviceLine).replace(/[\r\n]+/g,' '),
      html: emailBody,
    });

    if(result.error||!result.data?.id) return NextResponse.json({error:'Email provider did not accept the enquiry'},{status:502});
    return NextResponse.json({ success: true, id: result.data.id });
  } catch (error) {
    if (error instanceof EnquiryInputError) return NextResponse.json({error:error.message},{status:error.status});
    console.error('questionnaire: provider request not completed');
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
