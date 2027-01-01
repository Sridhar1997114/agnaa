import { NextRequest, NextResponse } from 'next/server';

interface InquiryPayload {
  projectType?: string;
  location?: string;
  plotSize?: string;
  facing?: string;
  roadWidthFt?: number | string;
  isCorner?: boolean;
  floors?: string;
  finishTier?: string;
  estimatedBuiltUp?: string;
  estimatedBudget?: string;
  budget?: string;
  timeline?: string;
  name?: string;
  phone?: string;
  email?: string;
  details?: string;
  website?: string; // honeypot field
}

function clean(value: unknown, max = 500): string {
  if (typeof value === 'number') return String(value);
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as InquiryPayload;

    // Honeypot check — silently accept bots
    if (clean(body.website)) {
      return NextResponse.json({ ok: true, id: 'ignored' });
    }

    const name = clean(body.name, 120);
    const phone = clean(body.phone, 40);
    const email = clean(body.email, 160);
    const projectType = clean(body.projectType, 120) || 'Architecture & Design';
    const location = clean(body.location, 120) || 'Hyderabad';
    const plotSize = clean(body.plotSize, 120);
    const facing = clean(body.facing, 40);
    const roadWidthFt = clean(body.roadWidthFt, 20);
    const isCorner = Boolean(body.isCorner);
    const floors = clean(body.floors, 40);
    const finishTier = clean(body.finishTier, 40);
    const estimatedBuiltUp = clean(body.estimatedBuiltUp, 60);
    const estimatedBudget = clean(body.estimatedBudget, 80);
    const budget = clean(body.budget, 120);
    const timeline = clean(body.timeline, 120);
    const details = clean(body.details, 2000);

    if (!name || (!phone && !email)) {
      return NextResponse.json(
        { ok: false, error: 'Please share your name and either a phone number or email address.' },
        { status: 400 }
      );
    }

    const inquiryId = `INQ-${Date.now().toString(36).toUpperCase()}`;
    const createdAt = new Date().toISOString();

    const record = {
      id: inquiryId,
      createdAt,
      name,
      phone,
      email,
      projectType,
      location,
      plotSize,
      facing,
      roadWidthFt,
      isCorner,
      floors,
      finishTier,
      estimatedBuiltUp,
      estimatedBudget,
      budget,
      timeline,
      details,
    };

    // Always emit a structured log so Vercel Runtime Logs capture every lead
    console.info('[AGNAA_INQUIRY]', JSON.stringify(record));

    const summaryText = [
      `New Project Inquiry (${inquiryId})`,
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : null,
      email ? `Email: ${email}` : null,
      `Type: ${projectType}`,
      `Location: ${location}`,
      plotSize ? `Plot: ${plotSize}` : null,
      facing ? `Facing: ${facing}${isCorner ? ' (Corner plot)' : ''}` : null,
      roadWidthFt ? `Road Width: ${roadWidthFt} ft` : null,
      floors ? `Floors: ${floors}` : null,
      finishTier ? `Finish: ${finishTier}` : null,
      estimatedBuiltUp ? `Est. Built-up: ${estimatedBuiltUp}` : null,
      estimatedBudget ? `Est. Range: ${estimatedBudget}` : null,
      budget ? `Budget Bracket: ${budget}` : null,
      timeline ? `Timeline: ${timeline}` : null,
      details ? `Notes: ${details}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const delivered: string[] = ['log'];

    // Optional 1: Telegram Bot notification
    const tgToken = process.env.TELEGRAM_BOT_TOKEN;
    const tgChatId = process.env.TELEGRAM_CHAT_ID;
    if (tgToken && tgChatId) {
      try {
        const res = await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: tgChatId,
            text: summaryText,
          }),
        });
        if (res.ok) delivered.push('telegram');
      } catch (err) {
        console.error('[AGNAA_INQUIRY_TELEGRAM_ERROR]', err);
      }
    }

    // Optional 2: Email via Resend
    const resendKey = process.env.RESEND_API_KEY;
    const notifyEmail = process.env.INQUIRY_NOTIFY_EMAIL || 'sridhar.ar@agnaa.in';
    const fromEmail = process.env.INQUIRY_FROM_EMAIL || 'AGNAA Inquiries <onboarding@resend.dev>';
    if (resendKey) {
      try {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [notifyEmail],
            reply_to: email || undefined,
            subject: `New agnaa.in inquiry: ${projectType} — ${name}`,
            text: summaryText,
          }),
        });
        if (res.ok) delivered.push('email');
      } catch (err) {
        console.error('[AGNAA_INQUIRY_EMAIL_ERROR]', err);
      }
    }

    // Optional 3: Supabase insert (if inquiries table exists & service key configured)
    const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const sbServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (sbUrl && sbServiceKey) {
      try {
        const res = await fetch(`${sbUrl}/rest/v1/inquiries`, {
          method: 'POST',
          headers: {
            apikey: sbServiceKey,
            Authorization: `Bearer ${sbServiceKey}`,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal',
          },
          body: JSON.stringify({
            reference_id: inquiryId,
            name,
            phone,
            email,
            project_type: projectType,
            location,
            plot_size: plotSize,
            budget: estimatedBudget || budget,
            timeline,
            details: [summaryText].join('\n'),
            created_at: createdAt,
          }),
        });
        if (res.ok) delivered.push('supabase');
      } catch (err) {
        console.error('[AGNAA_INQUIRY_SUPABASE_ERROR]', err);
      }
    }

    return NextResponse.json({
      ok: true,
      id: inquiryId,
      delivered,
    });
  } catch (err) {
    console.error('[AGNAA_INQUIRY_ERROR]', err);
    return NextResponse.json(
      { ok: false, error: 'Could not process your inquiry. Please reach us directly on WhatsApp or email.' },
      { status: 500 }
    );
  }
}
