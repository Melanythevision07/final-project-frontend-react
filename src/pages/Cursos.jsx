import React, { useState } from 'react';
import { BookOpen, Clock, User, PlayCircle } from 'lucide-react';
import { coursesData } from '../data/mockData';

export default function Cursos({ onSelectCourse }) {
  const [filter, setFilter] = useState('Todos');

  const filtered = coursesData.filter((c) =>
    filter === 'Todos' ? true : c.status === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {['Todos', 'En curso', 'Aprobado'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === status
                  ? 'bg-brand-500 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        <span className="text-sm text-slate-500">Mostrando {filtered.length} cursos asignados</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((course) => (
          <div key={course.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-50 px-2.5 py-1 rounded-md">
                  {course.category}
                </span>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    course.status === 'Aprobado'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-sky-100 text-sky-800'
                  }`}
                >
                  {course.status}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900">{course.title}</h3>
              <p className="text-xs text-slate-400 font-mono mt-1">{course.code}</p>

              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <p className="flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-400" /> {course.instructor}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-400" /> {course.schedule}
                </p>
                <p className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-slate-400" /> {course.completedModules} de {course.modules} resultados de aprendizaje
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <span>Progreso general</span>
                <span>{course.progress}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-4">
                <div className="bg-brand-500 h-full rounded-full" style={{ width: `${course.progress}%` }} />
              </div>

              <button
                onClick={() => onSelectCourse(course)}
                className="btn-primary w-full bg-slate-900 hover:bg-brand-600 text-white font-medium py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 transition"
              >
                <PlayCircle className="w-4 h-4" /> Entrar al Aula Virtual
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
