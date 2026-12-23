import { NextResponse } from 'next/server';
// The homepage now uses the validated, dedicated Storage feed. Do not proxy
// caller-supplied third-party URLs.
export function GET() {
  return NextResponse.json({error:'Instagram image proxy retired'},{status:410});
}
