// =============================================
// API: DASHBOARD ESTADÍSTICAS
// Proxy a la API de Python en Azure
// =============================================

import { NextRequest, NextResponse } from 'next/server';
import { DashboardStats, ApiResponse } from '@/types/database';

const PYTHON_API_URL = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:8000';

export async function GET(request: NextRequest) {
  try {
    console.log(`📊 Construyendo dashboard usando endpoints de API Python...`);
    
    // La API de Python no tiene /dashboard/stats
    // Vamos a construir el dashboard usando /equipos/listar
    
    const response = await fetch(`${PYTHON_API_URL}/equipos/listar`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        // Agregar autenticación básica si es necesaria
        'Authorization': 'Basic ' + Buffer.from('admin:admin').toString('base64'),
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      console.warn(`⚠️ No se pudo obtener datos de API Python (${response.status}), usando datos mock`);
      throw new Error(`API Python error: ${response.status}`);
    }

    const equiposData = await response.json();
    console.log('✅ Datos de equipos recibidos de API Python');

    // Construir estadísticas desde los datos de equipos
    const equipos = equiposData.equipos || equiposData.data || equiposData || [];
    
    const stats = {
      totalEquipos: equipos.length,
      equiposDisponibles: equipos.filter((e: any) => e.estatus?.toLowerCase().includes('disponible')).length,
      equiposEnUso: equipos.filter((e: any) => e.estatus?.toLowerCase().includes('uso')).length,
      equiposMantenimiento: equipos.filter((e: any) => 
        e.estatus?.toLowerCase().includes('mantenimiento') || 
        e.estatus?.toLowerCase().includes('reparación')
      ).length,
      equiposDañados: equipos.filter((e: any) => e.estatus?.toLowerCase().includes('dañ')).length,
      movimientosAbiertos: 0,
      movimientosMes: 0,
      equiposPorTipo: [],
      movimientosPorMes: [],
      estatusPorcentajes: []
    };

    // Retornar los datos construidos
    return NextResponse.json({
      success: true,
      data: stats,
      message: 'Dashboard cargado exitosamente'
    } as ApiResponse<DashboardStats>, { status: 200 });

  } catch (error) {
    console.warn('⚠️ API Python no disponible, usando datos mock:', error);
    
    // Fallback: retornar datos mock para desarrollo
    const mockDashboard: DashboardStats = {
      totalEquipos: 125,
      equiposDisponibles: 45,
      equiposEnUso: 62,
      equiposMantenimiento: 12,
      equiposDañados: 6,
      movimientosAbiertos: 3,
      movimientosMes: 28,
      equiposPorTipo: [
        { tipo: 'Cámara IP', cantidad: 45 },
        { tipo: 'Router', cantidad: 30 },
        { tipo: 'NVR', cantidad: 25 },
        { tipo: 'Switch', cantidad: 15 },
        { tipo: 'Sensor', cantidad: 10 }
      ],
      movimientosPorMes: [
        { mes: 'Nov 2025', cantidad: 28 },
        { mes: 'Oct 2025', cantidad: 35 },
        { mes: 'Sep 2025', cantidad: 42 },
        { mes: 'Ago 2025', cantidad: 38 },
        { mes: 'Jul 2025', cantidad: 31 },
        { mes: 'Jun 2025', cantidad: 29 }
      ],
      estatusPorcentajes: [
        { estatus: 'En uso', porcentaje: 49.6, color: '#3B82F6' },
        { estatus: 'Disponible', porcentaje: 36.0, color: '#10B981' },
        { estatus: 'Mantenimiento', porcentaje: 9.6, color: '#F59E0B' },
        { estatus: 'Dañado', porcentaje: 4.8, color: '#DC2626' }
      ]
    };
    
    return NextResponse.json({
      success: true,
      data: mockDashboard,
      message: 'Dashboard cargado con datos de demostración (API no disponible)'
    } as ApiResponse<DashboardStats>, { status: 200 });
  }
}