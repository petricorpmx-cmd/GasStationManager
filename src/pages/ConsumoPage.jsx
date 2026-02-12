import React, { useState, useMemo, useEffect } from 'react';
import { Plus, Search, ChevronLeft, ChevronRight, X, Database } from 'lucide-react';

const PAGE_SIZES = [5, 10, 25, 50];

const ConsumoPage = ({
  unidades,
  consumos,
  currentFuelRegistration,
  setCurrentFuelRegistration,
  onOpenModal,
  onViewUnitDatabase,
}) => {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Una fila por unidad (solo unidades que tienen al menos un registro de consumo)
  const unitsWithStats = useMemo(() => {
    const byUnit = new Map();
    consumos.forEach(c => {
      if (!c.unitId) return;
      const unit = unidades.find(u => u.id === c.unitId);
      if (!unit) return;
      if (!byUnit.has(unit.id)) {
        byUnit.set(unit.id, {
          unit,
          count: 0,
          totalMonto: 0,
        });
      }
      const row = byUnit.get(unit.id);
      row.count += 1;
      row.totalMonto += Number(c.montoMXN) || 0;
    });
    return Array.from(byUnit.values()).sort((a, b) =>
      (b.unit.numeroUnidad || '').localeCompare(a.unit.numeroUnidad || '')
    );
  }, [consumos, unidades]);

  const filteredUnits = useMemo(() => {
    if (!search.trim()) return unitsWithStats;
    const q = search.trim().toLowerCase();
    return unitsWithStats.filter(
      ({ unit }) =>
        (unit.modelo && unit.modelo.toLowerCase().includes(q)) ||
        (unit.numeroUnidad && unit.numeroUnidad.toLowerCase().includes(q)) ||
        (unit.placas && unit.placas.toLowerCase().includes(q))
    );
  }, [unitsWithStats, search]);

  const totalFiltered = filteredUnits.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedUnits = useMemo(
    () => filteredUnits.slice(startIndex, startIndex + pageSize),
    [filteredUnits, startIndex, pageSize]
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, pageSize]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages]);

  const pageNumbers = useMemo(() => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];
    let l;
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= safePage - delta && i <= safePage + delta)) {
        range.push(i);
      }
    }
    for (const i of range) {
      if (l) {
        if (i - l === 2) rangeWithDots.push(l + 1);
        else if (i - l !== 1) rangeWithDots.push('…');
      }
      rangeWithDots.push(i);
      l = i;
    }
    return rangeWithDots;
  }, [safePage, totalPages]);

  const handleNewCarga = () => {
    setCurrentFuelRegistration({
      ...currentFuelRegistration,
      unitId: null,
      cotoId: null,
      fecha: new Date().toISOString().split('T')[0],
      usuario: '',
      montoMXN: '',
      numeroTicket: '',
      ticketImg: null,
      odometroImg: null,
    });
    onOpenModal();
  };

  return (
    <div className="flex flex-col gap-3 h-[calc(100vh-11rem)] min-h-0">
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between shrink-0">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Buscar por unidad o modelo..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
          />
          {search && (
            <button type="button" onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:bg-slate-100 hover:text-slate-600" aria-label="Limpiar búsqueda">
              <X size={14} />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={handleNewCarga}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-blue-700 shadow-md shrink-0 transition-smooth focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
        >
          <Plus size={16} />
          Registrar carga
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col min-h-0 flex-1 transition-smooth hover:shadow-md">
        <div className="overflow-auto min-h-0 flex-1">
          <table className="w-full text-left table-fixed">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10 shrink-0">
              <tr>
                <th className="px-2 py-2 w-10 text-[9px] font-black text-slate-400 uppercase tracking-wider">#</th>
                <th className="px-2 py-2 text-[9px] font-black text-slate-400 uppercase tracking-wider min-w-0">Unidad</th>
                <th className="px-2 py-2 w-16 text-center text-[9px] font-black text-slate-400 uppercase tracking-wider">Cargas</th>
                <th className="px-2 py-2 w-24 text-right text-[9px] font-black text-slate-400 uppercase tracking-wider">Total Monto</th>
                <th className="px-2 py-2 w-14 text-right text-[9px] font-black text-slate-400 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedUnits.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500 text-xs">
                    {search ? 'Ninguna unidad coincide con la búsqueda.' : 'No hay unidades con registros de carga. Haz clic en "Registrar carga".'}
                  </td>
                </tr>
              ) : (
                paginatedUnits.map(({ unit, count, totalMonto }, index) => (
                  <tr key={unit.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-2 py-1.5">
                      <span className="text-xs font-bold text-slate-500">{startIndex + index + 1}</span>
                    </td>
                    <td className="px-2 py-1.5 min-w-0">
                      <span className="text-xs font-bold text-slate-800 truncate block">
                        {unit.numeroUnidad} – {unit.modelo}
                      </span>
                    </td>
                    <td className="px-2 py-1.5 text-center">
                      <span className="text-xs font-bold text-slate-600">{count}</span>
                    </td>
                    <td className="px-2 py-1.5 text-right">
                      <span className="text-xs font-bold text-slate-800">${totalMonto.toLocaleString()}</span>
                    </td>
                    <td className="px-2 py-1.5 text-right">
                      <button
                        type="button"
                        onClick={() => onViewUnitDatabase(unit)}
                        className="p-1 rounded bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-blue-600 inline-flex items-center gap-0.5"
                        title="Ver base de datos (registros de esta unidad)"
                      >
                        <Database size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalFiltered > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-50/90 border-t border-slate-100 shrink-0 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-500 font-bold uppercase tracking-wider">Mostrar</span>
              <select
                value={pageSize}
                onChange={e => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/30"
              >
                {PAGE_SIZES.map(n => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <span className="text-slate-500 font-bold uppercase tracking-wider">por página</span>
            </div>
            <span className="text-slate-600 font-medium">
              {totalFiltered === 0 ? '0' : `${startIndex + 1}-${Math.min(startIndex + pageSize, totalFiltered)}`} de {totalFiltered}
            </span>
            <div className="flex items-center gap-0.5">
              <button type="button" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={safePage <= 1} className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:pointer-events-none" aria-label="Página anterior">
                <ChevronLeft size={16} />
              </button>
              {pageNumbers.map((p, i) =>
                p === '…' ? (
                  <span key={`dot-${i}`} className="px-1 text-slate-400 font-bold">…</span>
                ) : (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setCurrentPage(p)}
                    className={`min-w-[1.75rem] py-1 px-1 rounded-lg text-xs font-bold ${safePage === p ? 'bg-blue-600 text-white shadow' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                  >
                    {p}
                  </button>
                )
              )}
              <button type="button" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={safePage >= totalPages} className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:pointer-events-none" aria-label="Página siguiente">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsumoPage;
