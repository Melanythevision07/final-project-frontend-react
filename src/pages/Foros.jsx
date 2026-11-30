import React, { useState } from 'react';
import { MessageSquare, PlusCircle } from 'lucide-react';
import { forumsData } from '../data/mockData';

export default function Foros() {
  const [forums, setForums] = useState(forumsData);
  const [comment, setComment] = useState('');
  const [activeForumId, setActiveForumId] = useState(null);

  const handleReply = (id) => {
    if (!comment.trim()) return;
    setForums((prev) =>
      prev.map((f) => (f.id === id ? { ...f, replies: f.replies + 1, lastActivity: 'Justo ahora' } : f))
    );
    setComment('');
    setActiveForumId(null);
  };

  return (
    <div className="space-y-4">
      {forums.map((forum) => (
        <div key={forum.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded">
              {forum.course}
            </span>
            <span className="text-xs text-slate-400">Última actividad: {forum.lastActivity}</span>
          </div>

          <h3 className="text-lg font-bold text-slate-900">{forum.title}</h3>
          <p className="text-sm text-slate-600 mt-2">{forum.description}</p>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-500">
              Iniciado por <span className="font-semibold text-slate-700">{forum.author}</span> •{' '}
              <span className="font-semibold text-brand-700">{forum.replies} participaciones</span>
            </div>

            <button
              onClick={() => setActiveForumId(activeForumId === forum.id ? null : forum.id)}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> Participar en el hilo
            </button>
          </div>

          {activeForumId === forum.id && (
            <div className="mt-4 flex gap-2">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Escribe tu aporte académico..."
                className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-500"
              />
              <button
                onClick={() => handleReply(forum.id)}
                className="btn-primary bg-slate-900 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" /> Publicar
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
