import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  return NextResponse.json({
    status: 'operational',
    engine_version: 'v2.4-calibrated',
    endpoints: {
      analyze: '/api/analyze',
      documentation: '/api',
    },
    supported_formats: ['image/jpeg', 'image/png', 'image/webp'],
    max_payload_bytes: 52428800,
  });
}
