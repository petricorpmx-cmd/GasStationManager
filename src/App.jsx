import React, { useState, useEffect } from 'react';
import { Menu, LogOut, Loader2, AlertCircle } from 'lucide-react';
import { emptyFuelRegistration } from './data/initialState';
import { useFleetData } from './hooks/useFleetData';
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
  const [currentFuelRegistration, setCurrentFuelRegistration] =
    useState(emptyFuelRegistration);

  const {
    unidades,
    usuarios,
    cotos,
    consumos,
    loading,
    error,
    refresh,
    addUnidad,
    updateUnidad,
    addUsuario,
    updateUsuario,
    addCoto,
    updateCoto,
    addConsumo,
    updateConsumo,
    deleteConsumo,
  } = useFleetData();

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_USER_KEY);
    }
  }, [currentUser]);

  const filteredConsumos = useFilteredConsumos(consumos, timeFilter);
  const { summaryReport, totals } = useSummaryReport(unidades, filteredConsumos);

  const handleSubmitFuel = async (e) => {
    e.preventDefault();
    if (activeTab === 'consumo') {
      try {
        await addConsumo(currentFuelRegistration);
        setCurrentFuelRegistration({
          ...emptyFuelRegistration,
          fecha: new Date().toISOString().split('T')[0],
          cotoId: null,
        });
      } catch (err) {
        console.error(err);
      }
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

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
          <p className="text-slate-600 font-medium">Cargando datos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md rounded-2xl bg-red-50 border border-red-200 p-6 text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-3" />
          <h2 className="font-bold text-red-800 mb-2">Error al cargar los datos</h2>
          <p className="text-sm text-red-700 mb-4">{error}</p>
          <button
            type="button"
            onClick={refresh}
            className="px-4 py-2 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700"
          >
            Reintentar
          </button>
        </div>
      </div>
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
              onUpdateConsumo={updateConsumo}
              onDeleteConsumo={deleteConsumo}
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
                  addUnidad={addUnidad}
                  updateUnidad={updateUnidad}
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
                <UsuariosPage
                  usuarios={usuarios}
                  addUsuario={addUsuario}
                  updateUsuario={updateUsuario}
                />
              )}
              {activeTab === 'cotos' && (
                <CotosPage
                  cotos={cotos}
                  addCoto={addCoto}
                  updateCoto={updateCoto}
                />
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
