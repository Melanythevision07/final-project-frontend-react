import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  MonitorPlay,
  ClipboardCheck,
  MessageSquare,
  MessagesSquare,
  Award,
  UserCircle,
  Users,
  ShieldAlert,
  GraduationCap,
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Panel Principal', icon: LayoutDashboard },
  { id: 'cursos', label: 'Cursos', icon: BookOpen },
  { id: 'aula', label: 'Aula Virtual', icon: MonitorPlay },
  { id: 'tareas', label: 'Tareas', icon: ClipboardCheck },
  { id: 'mensajes', label: 'Mensajes', icon: MessageSquare, badge: 1 },
  { id: 'foros', label: 'Foros', icon: MessagesSquare },
  { id: 'certificaciones', label: 'Certificaciones', icon: Award },
  { id: 'perfil', label: 'Perfil', icon: UserCircle },
  { id: 'usuarios', label: 'Usuarios', icon: Users },
  { id: 'supervision', label: 'Supervisión', icon: ShieldAlert },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col min-h-screen shrink-0 border-r border-white/10">
      <div className="p-5 flex items-center gap-3 border-b border-white/10">
        <div className="brand-logo p-2 rounded-xl text-white shadow-lg shadow-brand-500/20">
          <GraduationCap className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight text-white">Educa Academic</h1>
          <p className="text-xs text-slate-300">Gestión Académica 2026</p>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`sidebar-nav-item w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'sidebar-nav-active shadow-md shadow-brand-500/20'
                  : 'text-slate-300'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4" />
                {item.label}
              </span>
              {item.badge && (
                <span className="bg-secondary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 text-xs text-slate-300">
        <p className="font-semibold text-slate-200">Ficha 3310115 - ADSO</p>
        <p className="mt-0.5">CDMC Itagüí • v2.6</p>
      </div>
    </aside>
  );
}
