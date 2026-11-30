import React, { useState } from 'react';
import { Video, FileText, CheckCircle, Circle, Download, ExternalLink } from 'lucide-react';
import { coursesData } from '../data/mockData';

const lessons = [
  { id: 1, title: '1. Introducción a Principios SOLID y Arquitectura Limpia', duration: '45 min', completed: true, type: 'Video' },
  { id: 2, title: '2. Diseño de APIs RESTful con FastAPI y Pydantic', duration: '1h 20m', completed: true, type: 'Laboratorio' },
  { id: 3, title: '3. Persistencia con PostgreSQL, SQLAlchemy y Migraciones', duration: '55 min', completed: true, type: 'Video' },
  { id: 4, title: '4. Contenerización con Docker y Docker Compose', duration: '1h 10m', completed: false, type: 'Práctica' },
  { id: 5, title: '5. Despliegue, Pruebas Automatizadas y Seguridad JWT', duration: '50 min', completed: false, type: 'Evaluación' },
];

export default function AulaVirtual({ selectedCourse }) {
  const course = selectedCourse || coursesData[0];
  const [activeLesson, setActiveLesson] = useState(lessons[3]);
  const [completedIds, setCompletedIds] = useState([1, 2, 3]);

  const toggleComplete = (id) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-5">
        <div className="bg-slate-900 rounded-2xl aspect-video flex flex-col items-center justify-center text-white p-8 relative overflow-hidden border border-white/10">
          <div className="bg-brand-500/20 p-4 rounded-full mb-4 border border-brand-500/40">
            <Video className="w-10 h-10 text-brand-500" />
          </div>
          <span className="text-xs uppercase tracking-widest text-brand-400 font-semibold">
            {course.code} • Sesión Interactiva
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-center mt-2 max-w-xl">
            {activeLesson.title}
          </h3>
          <p className="text-slate-300 text-sm mt-2">Instructor: {course.instructor}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => toggleComplete(activeLesson.id)}
              className="btn-primary bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
            >
              {completedIds.includes(activeLesson.id) ? 'Lección Completada ✓' : 'Marcar como Completada'}
            </button>
            <a
              href="#material"
              onClick={(e) => e.preventDefault()}
              className="btn-secondary px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition"
            >
              <ExternalLink className="w-4 h-4" /> Sala Sincrónica Meet
            </a>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h4 className="font-bold text-slate-800 mb-3">Material de Apoyo y Guías de Aprendizaje</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: 'Guia_Aprendizaje_GA7_Backend.pdf', size: '1.8 MB' },
              { name: 'Plantilla_Docker_FastAPI.zip', size: '420 KB' },
            ].map((doc, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50">
                <div className="flex items-center gap-3 overflow-hidden">
                  <FileText className="w-5 h-5 text-brand-600 shrink-0" />
                  <div className="truncate">
                    <p className="text-sm font-medium text-slate-800 truncate">{doc.name}</p>
                    <p className="text-xs text-slate-400">{doc.size}</p>
                  </div>
                </div>
                <Download className="w-4 h-4 text-slate-500 shrink-0 cursor-pointer hover:text-brand-600" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 h-fit">
        <h4 className="font-bold text-slate-800 mb-1">Contenido del Módulo</h4>
        <p className="text-xs text-slate-500 mb-4">{course.title}</p>

        <div className="space-y-2">
          {lessons.map((lesson) => {
            const isDone = completedIds.includes(lesson.id);
            const isCurrent = activeLesson.id === lesson.id;
            return (
              <button
                key={lesson.id}
                onClick={() => setActiveLesson(lesson)}
                className={`w-full text-left p-3 rounded-xl border transition flex items-start gap-3 ${
                  isCurrent
                    ? 'border-brand-500 bg-brand-50/50'
                    : 'border-slate-100 hover:bg-slate-50'
                }`}
              >
                {isDone ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-sm font-semibold text-slate-800 leading-snug">{lesson.title}</p>
                  <span className="text-xs text-slate-500 mt-1 inline-block">
                    {lesson.type} • {lesson.duration}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
