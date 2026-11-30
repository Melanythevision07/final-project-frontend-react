import React from 'react';
import { BookOpen, CheckCircle2, Clock, Award, ArrowRight } from 'lucide-react';
import { coursesData, tasksData, currentUser } from '../data/mockData';

export default function Dashboard({ setActiveTab }) {
  return (
    <div className="space-y-6">
      <div className="dashboard-banner rounded-2xl p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
        <div>
          <span className="inline-block bg-brand-500/20 text-brand-100 border border-brand-500/30 text-xs font-semibold px-3 py-1 rounded-full mb-2">
            Ficha {currentUser.ficha} • Etapa Lectiva
          </span>
          <h3 className="text-2xl font-bold">¡Hola, {currentUser.name}!</h3>
          <p className="text-slate-300 text-sm mt-1 max-w-2xl">
            Tienes 2 evidencias próximas a vencer esta semana y una sesión sincrónica programada hoy a las 6:00 PM.
          </p>
        </div>
        <button
          onClick={() => setActiveTab('aula')}
          className="btn-primary bg-brand-500 hover:bg-brand-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2 transition shrink-0"
        >
          Ir al Aula Virtual <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-sm font-medium">Cursos Activos</span>
            <BookOpen className="w-5 h-5 text-brand-600" />
          </div>
          <p className="text-2xl font-bold text-slate-800">{coursesData.length}</p>
          <p className="text-xs text-slate-500 mt-1">3 en curso • 1 aprobado</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-sm font-medium">Avance Curricular</span>
            <CheckCircle2 className="w-5 h-5 text-brand-600" />
          </div>
          <p className="text-2xl font-bold text-slate-800">{currentUser.progress}%</p>
          <p className="text-xs text-brand-600 mt-1">+4% respecto al mes anterior</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-sm font-medium">Tareas Pendientes</span>
            <Clock className="w-5 h-5 text-amber-500" />
          </div>
          <p className="text-2xl font-bold text-slate-800">2</p>
          <p className="text-xs text-slate-500 mt-1">Próxima entrega: 04 Dic</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-sm font-medium">Certificados</span>
            <Award className="w-5 h-5 text-indigo-600" />
          </div>
          <p className="text-2xl font-bold text-slate-800">2</p>
          <p className="text-xs text-slate-500 mt-1">Listos para descarga PDF</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-slate-800">Progreso por Competencia</h4>
            <button onClick={() => setActiveTab('cursos')} className="text-xs font-semibold text-brand-600 hover:underline">
              Ver todos
            </button>
          </div>
          <div className="space-y-4">
            {coursesData.map((c) => (
              <div key={c.id}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-slate-700 truncate pr-2">{c.title}</span>
                  <span className="font-bold text-slate-800">{c.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-500 h-full rounded-full" style={{ width: `${c.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-slate-800">Evidencias Recientes</h4>
            <button onClick={() => setActiveTab('tareas')} className="text-xs font-semibold text-brand-600 hover:underline">
              Ir a tareas
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {tasksData.map((t) => (
              <div key={t.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{t.title}</p>
                  <p className="text-xs text-slate-500">{t.course} • Límite: {t.dueDate}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                    t.status === 'Calificado' || t.status === 'Entregado'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
