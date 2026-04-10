import { NextResponse } from 'next/server';

const attempts = new Map();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_MS = 30 * 60 * 1000; // 30 minute lockout

function getClientIP(request) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

function cleanupExpired() {
  const now = Date.now();
  for (const [ip, data] of attempts) {
    if (now - data.firstAttempt > LOCKOUT_MS) {
      attempts.delete(ip);
    }
  }
}

export async function POST(request) {
  cleanupExpired();

  const ip = getClientIP(request);
  const now = Date.now();
  const record = attempts.get(ip) || { count: 0, firstAttempt: now };

  // Reset window if expired
  if (now - record.firstAttempt > WINDOW_MS) {
    record.count = 0;
    record.firstAttempt = now;
  }

  // Check if locked out
  if (record.count >= MAX_ATTEMPTS) {
    const remaining = Math.ceil((LOCKOUT_MS - (now - record.firstAttempt)) / 60000);
    return NextResponse.json(
      { error: 'Too many attempts. Try again later.', retryAfterMinutes: remaining },
      { status: 429 }
    );
  }

  const { password } = await request.json();

  if (password === process.env.SITE_PASSWORD) {
    attempts.delete(ip);
    return NextResponse.json({ ok: true });
  }

  record.count += 1;
  attempts.set(ip, record);

  const remaining = MAX_ATTEMPTS - record.count;
  return NextResponse.json(
    { error: 'Unauthorized', attemptsRemaining: remaining },
    { status: 401 }
  );
}
