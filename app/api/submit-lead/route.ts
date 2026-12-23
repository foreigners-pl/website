import { readEnquiryJson, EnquiryInputError } from '@/lib/enquiry-input';
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import type { TrackingData } from '@/lib/utils/tracking';
import { readFileSync } from 'fs';
import { join } from 'path';
import { Resend } from 'resend';
import { AdminNotificationEmail, ClientConfirmationEmail } from '@/lib/email/templates';

// Workaround for Turbopack not loading non-NEXT_PUBLIC_ env vars
// Read .env.local directly
let SUPABASE_SERVICE_ROLE_KEY_CACHED: string | undefined;
let RESEND_API_KEY_CACHED: string | undefined;
let BUSINESS_EMAIL_CACHED: string | undefined;

function getEnvValue(key: string): string | undefined {
  // In production (Vercel), always use process.env
  if (process.env.NODE_ENV === 'production') {
    const envValue = process.env[key];
    return envValue;
  }
  // In development, try to read from .env.local for non-NEXT_PUBLIC_ variables
  try {
    const envPath = join(process.cwd(), '.env.local');
    const envContent = readFileSync(envPath, 'utf8');
    const lines = envContent.split(/\r?\n/);
    const keyLine = lines.find(line => {
      const trimmed = line.trim();
      return trimmed.startsWith(`${key}=`);
    });
    if (keyLine) {
      const value = keyLine.substring(keyLine.indexOf('=') + 1).trim();
      return value;
    }
  } catch (error) {
  }
  // Fallback to process.env in development
  const envValue = process.env[key];
  return envValue;
}

function getServiceRoleKey(): string | undefined {
  if (SUPABASE_SERVICE_ROLE_KEY_CACHED) {
    return SUPABASE_SERVICE_ROLE_KEY_CACHED;
  }
  SUPABASE_SERVICE_ROLE_KEY_CACHED = getEnvValue('SUPABASE_SERVICE_ROLE_KEY');
  return SUPABASE_SERVICE_ROLE_KEY_CACHED;
}

function getResendApiKey(): string | undefined {
  if (RESEND_API_KEY_CACHED) {
    return RESEND_API_KEY_CACHED;
  }
  RESEND_API_KEY_CACHED = getEnvValue('RESEND_API_KEY');
  return RESEND_API_KEY_CACHED;
}

function getBusinessEmail(): string | undefined {
  if (BUSINESS_EMAIL_CACHED) {
    return BUSINESS_EMAIL_CACHED;
  }
  BUSINESS_EMAIL_CACHED = getEnvValue('BUSINESS_EMAIL');
  return BUSINESS_EMAIL_CACHED;
}

// Interface for form submission data
interface LeadSubmission {
  // Contact Information
  full_name: string;
  email: string;
  phone: string;
  contact_method?: string;
  description: string;
  source: string;
  privacy_accepted: boolean;
  
  // Tracking data (optional)
  tracking?: TrackingData;
}

// Get IP address from request
function getClientIP(request: NextRequest): string {
  // Try various headers where IP might be stored
  const forwarded = request.headers.get('x-forwarded-for');
  const real = request.headers.get('x-real-ip');
  const cfConnecting = request.headers.get('cf-connecting-ip');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  if (real) {
    return real;
  }
  if (cfConnecting) {
    return cfConnecting;
  }
  
  return '';
}

// Rate limiting configuration
const RATE_LIMIT = {
  IP_MAX_SUBMISSIONS: 3,      // Max submissions per IP
  IP_WINDOW_HOURS: 1,         // Time window for IP limit (1 hour)
  EMAIL_MAX_SUBMISSIONS: 2,   // Max submissions per email
  EMAIL_WINDOW_HOURS: 24,     // Time window for email limit (24 hours)
};

// Check rate limits before allowing submission
async function checkRateLimit(
  supabaseAdmin: any,
  ip: string,
  email: string
): Promise<{ allowed: boolean; reason?: string }> {
  const now = new Date();
  
  // Check IP rate limit (last hour)
  const ipWindowStart = new Date(now.getTime() - RATE_LIMIT.IP_WINDOW_HOURS * 60 * 60 * 1000);
  const { count: ipCount, error: ipError } = await supabaseAdmin
    .from('lead_submissions')
    .select('*', { count: 'exact', head: true })
    .eq('ip_address', ip)
    .gte('created_at', ipWindowStart.toISOString());
  
  if (ipError) {
    // Allow submission if rate limit check fails (fail open)
    return { allowed: true };
  }
  
  if (ipCount !== null && ipCount >= RATE_LIMIT.IP_MAX_SUBMISSIONS) {
    return { 
      allowed: false, 
      reason: `Too many submissions. Please try again in ${RATE_LIMIT.IP_WINDOW_HOURS} hour.` 
    };
  }
  
  // Check email rate limit (last 24 hours)
  const emailWindowStart = new Date(now.getTime() - RATE_LIMIT.EMAIL_WINDOW_HOURS * 60 * 60 * 1000);
  const { count: emailCount, error: emailError } = await supabaseAdmin
    .from('lead_submissions')
    .select('*', { count: 'exact', head: true })
    .eq('email', email.toLowerCase())
    .gte('created_at', emailWindowStart.toISOString());
  
  if (emailError) {
    // Allow submission if rate limit check fails (fail open)
    return { allowed: true };
  }
  
  if (emailCount !== null && emailCount >= RATE_LIMIT.EMAIL_MAX_SUBMISSIONS) {
    return { 
      allowed: false, 
      reason: `You've already submitted a request. We'll contact you soon.` 
    };
  }
  
  return { allowed: true };
}

// Get geolocation data from IP using ipapi.co (free tier)
async function getGeolocation(ip: string) {
  if (!ip || ip === '127.0.0.1' || ip === '::1' || ip.startsWith('192.168.')) {
    return {
      country_code: null,
      country_name: null,
      city: null,
      region: null,
    };
  }
  
  try {
    const response = await fetch(`https://ipapi.co/${ip}/json/`, {
      headers: { 'User-Agent': 'foreigners-website' },
    });
    
    if (!response.ok) {
      return {
        country_code: null,
        country_name: null,
        city: null,
        region: null,
      };
    }
    
    const data = await response.json();
    
    return {
      country_code: data.country_code || null,
      country_name: data.country_name || null,
      city: data.city || null,
      region: data.region || null,
    };
  } catch (error) {
    return {
      country_code: null,
      country_name: null,
      city: null,
      region: null,
    };
  }
}

// Send email notifications
async function sendEmailNotifications(
  leadData: any,
  ipAddress: string,
  geoData: any
) {
  const resendKey = getResendApiKey();
  // Read fresh every time to avoid caching issues
  const adminEmailEnv = getEnvValue('BUSINESS_EMAIL');
  
  // Support multiple emails separated by comma
  const adminEmails = adminEmailEnv 
    ? adminEmailEnv.split(',').map(email => email.trim()).filter(Boolean)
    : [];
  
  
  if (!resendKey) {
    return { success: false, reason: 'RESEND_API_KEY not configured' };
  }
  
  const resend = new Resend(resendKey);
  
  if (adminEmails.length === 0) {
  }
  
  try {
    // Send admin notification email to each recipient individually
    for (const adminEmail of adminEmails) {
      try {
        const adminResult = await resend.emails.send({
          from: 'Website Leads <noreply@foreigners.pl>',
          to: adminEmail,
          subject: `New Lead: ${leadData.full_name}`,
          html: AdminNotificationEmail({
            fullName: leadData.full_name,
            email: leadData.email,
            phone: leadData.phone,
            phoneCountryCode: leadData.phone_country_code,
            description: leadData.description,
            source: leadData.source,
            tracking: {
              referrer: leadData.referrer,
              utm_source: leadData.utm_source,
              utm_medium: leadData.utm_medium,
              utm_campaign: leadData.utm_campaign,
              device_type: leadData.device_type,
              browser_name: leadData.browser_name,
            },
            ipAddress: ipAddress,
            location: {
              city: geoData.city,
              region: geoData.region,
              country_name: geoData.country_name,
            },
            submittedAt: new Date().toISOString(),
          }),
        });
        // Delay between emails to avoid rate limiting (Resend allows 2/sec)
        await new Promise(resolve => setTimeout(resolve, 600));
      } catch (adminError) {
      }
    }
    
    // Small delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Send client confirmation email
    try {
      const clientResult = await resend.emails.send({
        from: 'Foreigners <noreply@foreigners.pl>',
        to: leadData.email,
        subject: 'Thank you for contacting us!',
        html: ClientConfirmationEmail({
          fullName: leadData.full_name,
          source: leadData.source,
        }),
      });
    } catch (clientError) {
    }
    
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
}

// Function to send lead data to CRM
async function sendToCRM(leadData: any) {
    const crmUrl = process.env.CRM_WEBHOOK_URL || 'https://crm.foreigners.pl/api/webhooks/leads';
    const crmSecret = process.env.CRM_WEBHOOK_SECRET;

  if (!crmSecret) {
    return;
  }

  try {

    const maxRetries = 3;
    const retryDelayMs = 2000;
    let lastError = null;
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      let response, responseStatus, responseText;
      try {
        if (attempt > 1) {
          await new Promise(res => setTimeout(res, retryDelayMs));
        }
        response = await fetch(crmUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${crmSecret}`,
          },
          body: JSON.stringify({
            full_name: leadData.full_name,
            email: leadData.email,
            phone_country_code: leadData.phone_country_code,
            phone: leadData.phone,
            description: leadData.description,
            source: leadData.source,
            privacy_accepted: leadData.privacy_accepted,
            tracking: {
              ip: leadData.ip,
              city: leadData.city,
              country: leadData.country_name,
              userAgent: leadData.user_agent,
              referrer: leadData.referrer,
              utm_campaign: leadData.utm_campaign,
              utm_source: leadData.utm_source,
              utm_medium: leadData.utm_medium,
            }
          }),
        });
        responseStatus = response.status;
        try {
          responseText = await response.text();
        } catch (e) {
          responseText = '[Error reading response body]';
        }

        if (!response.ok) {
          throw new Error(`CRM webhook error: ${responseStatus} - ${responseText}`);
        }

        let result = null;
        try {
          result = JSON.parse(responseText);
        } catch (e) {
          result = responseText;
        }
        return { success: true, result };
      } catch (error) {
        lastError = error;
        // If not last attempt, will retry
      }
    }
    // All retries failed
    return { success: false, error: lastError };

  } catch (error) {
    // Don't throw - we don't want to fail the form submission
    return { success: false, error };
  }
}

// Interface for form submission data
interface LeadSubmission {
  // Contact Information
  full_name: string;
  email: string;
  phone: string;
  phone_country_code?: string;
  contact_method?: string;
  description: string;
  source: string;
  privacy_accepted: boolean;
  
  // Tracking data (optional)
  tracking?: TrackingData;
}

const isText=(value:unknown,max:number):value is string => typeof value==='string' && value.length<=max && Boolean(value.trim());

export async function POST(request: NextRequest) {
  try {
    const body = await readEnquiryJson(request) as unknown as LeadSubmission;
    
    
    // Validate required fields
    if (!body || !isText(body.full_name,120) || !isText(body.email,254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim()) || !isText(body.phone,45) || !isText(body.description,4000) || !isText(body.source,150) || body.privacy_accepted !== true) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, phone, description, and privacy acceptance are required' },
        { status: 400 }
      );
    }
    
    // Get IP address
    const ip_address = getClientIP(request);
    
    // Get geolocation data
    const geoData = await getGeolocation(ip_address);
    
    // Prepare data for database
    const leadData = {
      // Contact Information
      full_name: body.full_name,
      email: body.email,
      phone: body.phone,
      phone_country_code: body.phone_country_code || '+48',
      contact_method: body.contact_method,
      description: body.description, // <-- Fix: ensure description is included
      source: body.source,
      privacy_accepted: body.privacy_accepted,

      // IP & Geolocation
      ip_address: ip_address || null,
      ...geoData,

      // Tracking Data (from client)
      cookies_accepted: body.tracking?.cookies_accepted || false,
      browser_name: body.tracking?.browser_name || null,
      browser_version: body.tracking?.browser_version || null,
      device_type: body.tracking?.device_type || null,
      device_vendor: body.tracking?.device_vendor || null,
      device_model: body.tracking?.device_model || null,
      os_name: body.tracking?.os_name || null,
      os_version: body.tracking?.os_version || null,
      referrer: body.tracking?.referrer || null,
      referrer_domain: body.tracking?.referrer_domain || null,
      utm_source: body.tracking?.utm_source || null,
      utm_medium: body.tracking?.utm_medium || null,
      utm_campaign: body.tracking?.utm_campaign || null,
      utm_term: body.tracking?.utm_term || null,
      utm_content: body.tracking?.utm_content || null,
      landing_page: body.tracking?.landing_page || null,
      current_page: body.tracking?.current_page || null,
      session_duration: body.tracking?.session_duration || null,
      pages_viewed: body.tracking?.pages_viewed || null,
      is_returning_visitor: body.tracking?.is_returning_visitor || false,
      screen_resolution: body.tracking?.screen_resolution || null,
      language: body.tracking?.language || null,
      user_agent: body.tracking?.user_agent || null,
      user_local_time: body.tracking?.user_local_time || null,
      user_timezone: body.tracking?.user_timezone || null,
    };
    
    
    // Create admin client (bypasses RLS)
    // Service key comes from environment variable (set in Vercel dashboard for production)
    const serviceKey = getServiceRoleKey();
    
    if (!serviceKey) {
      console.error('lead intake: server configuration unavailable');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }
    
    
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      serviceKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    );
    
    // Check rate limits before allowing submission
    const rateLimitCheck = await checkRateLimit(supabaseAdmin, ip_address, body.email);
    if (!rateLimitCheck.allowed) {
      return NextResponse.json(
        { error: rateLimitCheck.reason || 'Too many submissions. Please try again later.' },
        { status: 429 }
      );
    }
    
    const { data, error } = await supabaseAdmin
      .from('lead_submissions')
      .insert([leadData])
      .select();
    
    if (error) {
      console.error('lead intake: record could not be saved');
      return NextResponse.json(
        { error: 'Failed to submit form' },
        { status: 500 }
      );
    }
    
    
    // Send email notifications and CRM sync - MUST await in serverless environment
    // Otherwise the function terminates before these complete
    try {
      const result = await sendEmailNotifications(leadData, ip_address, geoData);
      if (!result.success) console.warn('lead intake: notification not accepted');
    } catch (error) {
    }

    try {
      const result = await sendToCRM(leadData);
      if (!result?.success) console.warn('lead intake: CRM acknowledgement unavailable');
    } catch (error) {
    }
    
    return NextResponse.json(
      { success: true, data },
      { status: 200 }
    );
    
  } catch (error) {
    if (error instanceof EnquiryInputError) return NextResponse.json({error:error.message},{status:error.status});
    console.error('lead intake: unexpected failure');
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
