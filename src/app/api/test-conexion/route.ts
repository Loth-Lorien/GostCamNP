import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const pythonApiUrl = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:8000';
    console.log(`Probando conexión a ${pythonApiUrl}...`);
    
    const response = await fetch(`${pythonApiUrl}/`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    
    return NextResponse.json({
      success: true,
      message: 'Conexión exitosa con API externa',
      data: data
    });

  } catch (error) {
    console.error('Error conectando con API externa:', error);
    const pythonApiUrl = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:8000';
    
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Error desconocido',
      message: `No se pudo conectar con ${pythonApiUrl}`
    }, { status: 500 });
  }
}