import React, { useState } from 'react';
import { Upload, CheckCircle2, Clock, FileCheck } from 'lucide-react';
import { tasksData } from '../data/mockData';

export default function Tareas() {
  const [tasks, setTasks] = useState(tasksData);
  const [submittingId, setSubmittingId] = useState(null);

  const handleDeliver = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: 'Entregado' } : t))
    );
    setSubmittingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-800">Cronograma de Evidencias</h3>
            <p className="text-xs text-slate-500">Gestiona tus entregas técnicas y revisa las rúbricas evaluadas</p>
          </div>
          <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg">
            Total: {tasks.length} evidencias
          </span>
        </div>

        <div className="divide-y divide-slate-200">
          {tasks.map((task) => (
            <div key={task.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">{task.id}</span>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded ${
                      task.priority === 'Alta'
                        ? 'bg-rose-50 text-rose-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    Prioridad {task.priority}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900">{task.title}</h4>
                <p className="text-xs text-slate-500">{task.course} • Fecha límite: {task.dueDate}</p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {task.score && (
                  <span className="text-sm font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg">
                    Nota: {task.score}
                  </span>
                )}

                {task.status === 'Pendiente' || task.status === 'En progreso' ? (
                  submittingId === task.id ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDeliver(task.id)}
                        className="btn-primary bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold px-3 py-2 rounded-lg"
                      >
                        Confirmar Envío
                      </button>
                      <button
                        onClick={() => setSubmittingId(null)}
                        className="text-xs text-slate-500 hover:text-slate-700 px-2"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setSubmittingId(task.id)}
                      className="btn-primary bg-slate-900 hover:bg-brand-600 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-2 transition"
                    >
                      <Upload className="w-3.5 h-3.5" /> Subir Evidencia
                    </button>
                  )
                ) : (
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg">
                    {task.status === 'Calificado' ? <FileCheck className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                    {task.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
