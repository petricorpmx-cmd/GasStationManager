import React, { useState, useEffect } from 'react';
import { Menu, LogOut } from 'lucide-react';
import {
  initialUnidades,
  initialUsuarios,
  initialCotos,
  initialConsumos,
  emptyFuelRegistration,
} from './data/initialState';
import { useFilteredConsumos } from './hooks/useFilteredConsumos';
import { useSummaryReport } from './hooks/useSummaryReport';
import Sidebar from './components/layout/Sidebar';
import { LoginPage, SummaryPage, UnidadesPage, ConsumoPage, UsuariosPage, CotosPage, UnidadDetailPage } from './pages';
import FuelRegistrationModal from './components/modals/FuelRegistrationModal';

const STORAGE_USER_KEY = 'fleet-admin-user';

const TAB_TITLES = {
  summary: 'Resumen',
  unidades: 'Unidades',
  consumo: 'Consumo',
  usuarios: 'Usuarios',
  cotos: 'Cotos',
};

/**
 * Aplicación de Gestión de Flota y Auditoría de Consumo.
 * Resumen con reportes generales y filtros temporales (semana, mes, año).
 */
const App = () => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_USER_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [activeTab, setActiveTab] = useState('unidades');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [timeFilter, setTimeFilter] = useState('todo');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewUnitId, setViewUnitId] = useState(null);

  const [unidades, setUnidades] = useState(initialUnidades);
  const [usuarios, setUsuarios] = useState(initialUsuarios);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_USER_KEY);
    }
  }, [currentUser]);
  const [cotos, setCotos] = useState(initialCotos);
  const [consumos, setConsumos] = useState(initialConsumos);
  const [currentFuelRegistration, setCurrentFuelRegistration] =
    useState(emptyFuelRegistration);

  const filteredConsumos = useFilteredConsumos(consumos, timeFilter);
  const { summaryReport, totals } = useSummaryReport(unidades, filteredConsumos);

  const handleSubmitFuel = (e) => {
    e.preventDefault();
    if (activeTab === 'consumo') {
      const record = { ...currentFuelRegistration, id: Date.now() };
      setConsumos([...consumos, record]);
      setCurrentFuelRegistration({
        ...emptyFuelRegistration,
        fecha: new Date().toISOString().split('T')[0],
        cotoId: null,
      });
    }
    setIsModalOpen(false);
  };

  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return (
      <LoginPage
        usuarios={usuarios}
        onLogin={handleLogin}
      />
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden tap-highlight-none">
      <Sidebar
        sidebarOpen={sidebarOpen}
        onToggle={() => setSidebarOpen((o) => !o)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="flex-1 overflow-y-auto flex flex-col relative min-w-0">
        <header className="bg-white/95 backdrop-blur-sm border-b border-slate-200/80 px-6 sm:px-8 py-5 sticky top-0 z-20 shadow-sm shadow-slate-200/50">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen((o) => !o)}
                className="p-2.5 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-smooth focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 shrink-0"
                aria-label={sidebarOpen ? 'Cerrar menú' : 'Abrir menú'}
              >
                <Menu size={22} strokeWidth={2} />
              </button>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight truncate">
                  {viewUnitId != null ? 'Base de datos · Unidad' : TAB_TITLES[activeTab] || activeTab}
                </h1>
                <p className="text-slate-500 text-sm mt-0.5">
                  {viewUnitId != null ? 'Registros de carga y vista previa' : 'Control operativo de flota vehicular'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-medium text-slate-500 truncate max-w-[140px] sm:max-w-[200px]" title={currentUser.email}>
                {currentUser.email}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 font-bold text-[10px] uppercase tracking-wider transition-smooth focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
                aria-label="Cerrar sesión"
              >
                <LogOut size={16} />
                Salir
              </button>
            </div>
          </div>
        </header>

        <section className="p-6 sm:p-8 flex-1 min-h-0">
          {viewUnitId != null ? (
            <UnidadDetailPage
              unitId={viewUnitId}
              unidades={unidades}
              consumos={consumos}
              usuarios={usuarios}
              onUpdateConsumo={(updated) =>
                setConsumos(consumos.map(c => (c.id === updated.id ? updated : c)))
              }
              onDeleteConsumo={(id) => setConsumos(consumos.filter(c => c.id !== id))}
              onBack={() => setViewUnitId(null)}
            />
          ) : (
            <>
              {activeTab === 'summary' && (
                <SummaryPage
                  summaryReport={summaryReport}
                  totals={totals}
                  unidades={unidades}
                  cotos={cotos}
                  filteredConsumos={filteredConsumos}
                  filteredConsumosCount={filteredConsumos.length}
                  timeFilter={timeFilter}
                  setTimeFilter={setTimeFilter}
                  onViewUnitDatabase={(unit) => setViewUnitId(unit.id)}
                />
              )}
              {activeTab === 'unidades' && (
                <UnidadesPage
                  unidades={unidades}
                  setUnidades={setUnidades}
                  onViewUnitDatabase={(unit) => setViewUnitId(unit.id)}
                />
              )}
              {activeTab === 'consumo' && (
                <ConsumoPage
                  unidades={unidades}
                  consumos={consumos}
                  currentFuelRegistration={currentFuelRegistration}
                  setCurrentFuelRegistration={setCurrentFuelRegistration}
                  onOpenModal={() => setIsModalOpen(true)}
                  onViewUnitDatabase={(unit) => setViewUnitId(unit.id)}
                />
              )}
              {activeTab === 'usuarios' && (
                <UsuariosPage usuarios={usuarios} setUsuarios={setUsuarios} />
              )}
              {activeTab === 'cotos' && (
                <CotosPage cotos={cotos} setCotos={setCotos} />
              )}
            </>
          )}
        </section>

        <FuelRegistrationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          currentFuelRegistration={currentFuelRegistration}
          setCurrentFuelRegistration={setCurrentFuelRegistration}
          unidades={unidades}
          usuarios={usuarios}
          cotos={cotos}
          onSubmit={handleSubmitFuel}
        />
      </main>
    </div>
  );
};

export default App;
