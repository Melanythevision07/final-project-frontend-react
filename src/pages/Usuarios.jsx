import React, { useState } from 'react';
import { usersListData } from '../data/mockData';

export default function Usuarios() {
  const [query, setQuery] = useState('');

  const filtered = usersListData.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.role.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-800">Integrantes Ficha 3310115</h3>
          <p className="text-xs text-slate-500">Aprendices, voceros e instructores vinculados</p>
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filtrar por nombre o rol..."
          className="border border-slate-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-brand-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
            <tr>
              <th className="px-5 py-3">Nombre</th>
              <th className="px-5 py-3">Documento</th>
              <th className="px-5 py-3">Rol</th>
              <th className="px-5 py-3">Estado</th>
              <th className="px-5 py-3">Promedio</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50/70">
                <td className="px-5 py-3.5 font-semibold text-slate-800">{u.name}</td>
                <td className="px-5 py-3.5 text-slate-500 font-mono text-xs">{u.document}</td>
                <td className="px-5 py-3.5">
                  <span className="text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded">
                    {u.role}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-xs font-semibold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full">
                    {u.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 font-semibold text-slate-700">{u.avg ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
