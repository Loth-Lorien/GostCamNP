import { NextRequest, NextResponse } from 'next/server';

// TODO: Implementar la lógica de traslados de equipos
export async function GET(request: NextRequest) {
  return NextResponse.json({ 
    message: 'Endpoint de traslados en desarrollo',
    timestamp: new Date().toISOString()
  });
}

export async function POST(request: NextRequest) {
  return NextResponse.json({ 
    message: 'Endpoint de traslados en desarrollo - POST',
    timestamp: new Date().toISOString()
  });
}