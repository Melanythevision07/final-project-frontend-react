import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Cursos from './pages/Cursos';
import AulaVirtual from './pages/AulaVirtual';
import Tareas from './pages/Tareas';
import Mensajes from './pages/Mensajes';
import Foros from './pages/Foros';
import Certificaciones from './pages/Certificaciones';
import Perfil from './pages/Perfil';
import Usuarios from './pages/Usuarios';
import Supervision from './pages/Supervision';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleSelectCourse = (course) => {
    setSelectedCourse(course);
    setActiveTab('aula');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'cursos':
        return <Cursos onSelectCourse={handleSelectCourse} />;
      case 'aula':
        return <AulaVirtual selectedCourse={selectedCourse} />;
      case 'tareas':
        return <Tareas />;
      case 'mensajes':
        return <Mensajes />;
      case 'foros':
        return <Foros />;
      case 'certificaciones':
        return <Certificaciones />;
      case 'perfil':
        return <Perfil />;
      case 'usuarios':
        return <Usuarios />;
      case 'supervision':
        return <Supervision />;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
