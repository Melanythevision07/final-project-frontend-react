import React, { useState } from 'react';
import { currentUser } from '../data/mockData';

export default function Perfil() {
  const [email, setEmail] = useState(currentUser.email);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
      <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
        <div className="w-16 h-16 rounded-2xl bg-brand-600 text-white text-xl font-bold flex items-center justify-center">
          {currentUser.avatar}
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">{currentUser.name}</h3>
          <p className="text-sm text-brand-600 font-medium">{currentUser.role}</p>
          <p className="text-xs text-slate-500 mt-0.5">{currentUser.program}</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ID Aprendiz</label>
            <input type="text" disabled value={currentUser.id} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-500" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Ficha de Caracterización</label>
            <input type="text" disabled value={currentUser.ficha} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-500" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Correo Institucional</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          {saved ? <span className="text-xs font-semibold text-emerald-600">✓ Cambios guardados</span> : <span />}
          <button type="submit" className="btn-primary bg-slate-900 hover:bg-brand-600 text-white text-sm font-semibold px-5 py-2 rounded-lg transition">
            Actualizar Perfil
          </button>
        </div>
      </form>
    </div>
  );
}
