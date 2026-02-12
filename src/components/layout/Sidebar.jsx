import React from 'react';
import { Truck, Fuel, Users, BarChart3, FolderTree, ChevronLeft, ChevronRight } from 'lucide-react';
import NavItem from './NavItem';

const Sidebar = ({ sidebarOpen, onToggle, activeTab, setActiveTab }) => (
  <aside
    className={`bg-slate-900 text-white flex flex-col shadow-xl z-30 transition-[width] duration-300 ease-out ${
      sidebarOpen ? 'w-64' : 'w-[4.5rem]'
    }`}
  >
    <div className="p-4 flex items-center justify-between gap-2 border-b border-slate-800/80 min-h-[4rem] shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <div className="bg-blue-500 p-2.5 rounded-xl shrink-0 shadow-lg shadow-blue-600/30">
          <Truck size={20} className="text-white" />
        </div>
        {sidebarOpen && (
          <span className="font-bold text-sm tracking-widest text-slate-100 truncate">FLEET INNAM</span>
        )}
      </div>
      {onToggle && (
        <button
          type="button"
          onClick={onToggle}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-smooth focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 shrink-0"
          aria-label={sidebarOpen ? 'Contraer menú' : 'Expandir menú'}
        >
          {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      )}
    </div>

    <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto overflow-x-hidden">
      <NavItem
        icon={<BarChart3 size={20} />}
        label="Resumen"
        active={activeTab === 'summary'}
        isOpen={sidebarOpen}
        onClick={() => setActiveTab('summary')}
      />
      <NavItem
        icon={<Truck size={20} />}
        label="Unidades"
        active={activeTab === 'unidades'}
        isOpen={sidebarOpen}
        onClick={() => setActiveTab('unidades')}
      />
      <NavItem
        icon={<Fuel size={20} />}
        label="Consumo"
        active={activeTab === 'consumo'}
        isOpen={sidebarOpen}
        onClick={() => setActiveTab('consumo')}
      />
      <NavItem
        icon={<Users size={20} />}
        label="Usuarios"
        active={activeTab === 'usuarios'}
        isOpen={sidebarOpen}
        onClick={() => setActiveTab('usuarios')}
      />
      <NavItem
        icon={<FolderTree size={20} />}
        label="Cotos"
        active={activeTab === 'cotos'}
        isOpen={sidebarOpen}
        onClick={() => setActiveTab('cotos')}
      />
    </nav>
  </aside>
);


export default Sidebar;
