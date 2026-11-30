import React from 'react';
import { Bell, Search } from 'lucide-react';
import { currentUser } from '../data/mockData';

export default function Header({ activeTab, setActiveTab }) {
  const titles = {
    dashboard: 'Resumen Académico',
    cursos: 'Mis Cursos y Programas',
    aula: 'Aula Virtual Interactiva',
    tareas: 'Evidencias y Tareas',
    mensajes: 'Bandeja de Mensajes',
    foros: 'Foros de Discusión',
    certificaciones: 'Certificados y Constancias',
    perfil: 'Perfil del Aprendiz',
    usuarios: 'Directorio de Usuarios',
    supervision: 'Supervisión y Seguimiento',
  };

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <div>
        <h2 className="text-xl font-bold text-slate-800">{titles[activeTab] || 'Plataforma LMS'}</h2>
        <p className="text-xs text-slate-500">{currentUser.center}</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
          <Search className="w-4 h-4 text-slate-400 mr-2" />
          <input
            type="text"
            placeholder="Buscar curso, evidencia..."
            className="bg-transparent text-sm focus:outline-none text-slate-700 w-48"
          />
        </div>

        <button
          onClick={() => setActiveTab('mensajes')}
          className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition"
          title="Notificaciones"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary rounded-full"></span>
        </button>

        <button
          onClick={() => setActiveTab('perfil')}
          className="flex items-center gap-2.5 pl-3 border-l border-slate-200 text-left hover:opacity-80 transition"
        >
          <div className="w-9 h-9 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center text-sm">
            {currentUser.avatar}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800 leading-tight">{currentUser.name}</p>
            <p className="text-xs text-brand-600 font-medium">{currentUser.role}</p>
          </div>
        </button>
      </div>
    </header>
  );
}
