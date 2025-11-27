import { NextRequest, NextResponse } from 'next/server';

// TODO: Implementar la lógica para configurar tabla de traslados
export async function GET(request: NextRequest) {
  return NextResponse.json({ 
    message: 'Endpoint de setup de tabla traslados en desarrollo',
    timestamp: new Date().toISOString()
  });
}

export async function POST(request: NextRequest) {
  return NextResponse.json({ 
    message: 'Endpoint de setup de tabla traslados en desarrollo - POST',
    timestamp: new Date().toISOString()
  });
}