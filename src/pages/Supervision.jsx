import React from 'react';
import { ShieldCheck, AlertTriangle, TrendingUp } from 'lucide-react';

export default function Supervision() {
  const metrics = [
    { label: 'Asistencia Promedio Ficha', value: '94.2%', status: 'Óptimo', icon: ShieldCheck, color: 'text-brand-600' },
    { label: 'Alertas Tempranas de Deserción', value: '1 Aprendiz', status: 'En seguimiento', icon: AlertTriangle, color: 'text-amber-500' },
    { label: 'Cumplimiento Resultados de Aprendizaje', value: '81.5%', status: 'En meta', icon: TrendingUp, color: 'text-brand-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500">{m.label}</span>
                <Icon className={`w-5 h-5 ${m.color}`} />
              </div>
              <p className="text-2xl font-bold text-slate-900">{m.value}</p>
              <p className="text-xs text-slate-500 mt-1">Estado: {m.status}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-4">Bitácora de Supervisión y Representación</h3>
        <div className="space-y-3 text-sm">
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <p className="font-semibold text-slate-800">Acta #14 - Revisión de Proyectos Formativos</p>
            <p className="text-xs text-slate-500 mt-1">
              Validación de repositorios Git, despliegue de bases de datos y preparación para etapa productiva (Julio 2027).
            </p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <p className="font-semibold text-slate-800">Articulación Empresarial y Bienestar</p>
            <p className="text-xs text-slate-500 mt-1">
              Gestión de espacios con empresas del sector TI del Valle de Aburrá para aprendices ADSO.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
