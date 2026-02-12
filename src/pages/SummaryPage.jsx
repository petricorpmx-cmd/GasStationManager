import React, { useState, useMemo } from 'react';
import { DollarSign, Truck, FileText, Calendar, BarChart3, Download, FileDown, LayoutGrid, Receipt } from 'lucide-react';
import { StatCard } from '../components/ui';

const SUBMODULES = [
  { id: 'porVehiculo', label: 'Por vehículo', icon: LayoutGrid },
  { id: 'grafica', label: 'Gráfica comparativa', icon: BarChart3 },
  { id: 'porCoto', label: '$ por coto', icon: Receipt },
];

const PERIOD_LABELS = { todo: 'Todo', semana: 'Semana', mes: 'Mes', año: 'Año' };
const FILTER_UPPER = { todo: 'TODO', semana: 'SEMANA', mes: 'MES', año: 'AÑO' };

function buildReporteTexto(summaryReport, totals, filteredConsumosCount, timeFilter) {
  const ahora = new Date();
  const fechaGen = ahora.toLocaleString('es-MX', {
    dateStyle: 'short',
    timeStyle: 'medium',
  });
  const line = '==========================================';
  const sep = '------------------------------------------';

  const ordenadoPorMonto = [...summaryReport].sort((a, b) => b.totalMonto - a.totalMonto);
  const conCargas = ordenadoPorMonto.filter(u => u.count > 0);
  const sinCargas = ordenadoPorMonto.filter(u => u.count === 0);

  let t = '';
  t += `REPORTE DE FLOTA - FILTRO: ${FILTER_UPPER[timeFilter] || timeFilter.toUpperCase()}\n`;
  t += `Generado el: ${fechaGen}\n`;
  t += `${line}\n\n`;

  t += 'RESUMEN GENERAL:\n';
  t += `- Inversión Total: $${totals.monto.toLocaleString()} MXN\n`;
  t += `- Registros Realizados: ${filteredConsumosCount}\n`;
  t += `- Unidades con cargas en período: ${conCargas.length}\n`;
  t += `- Unidades sin cargas en período: ${sinCargas.length}\n\n`;

  if (conCargas.length > 0) {
    t += 'MAYOR GASTO (ranking por inversión):\n';
    t += sep + '\n';
    conCargas.slice(0, 10).forEach((item, i) => {
      t += `${i + 1}. ${item.numeroUnidad} - ${item.modelo}: $${item.totalMonto.toLocaleString()} MXN (${item.count} carga${item.count !== 1 ? 's' : ''})\n`;
    });
    t += '\n';
  }

  t += 'DESGLOSE POR UNIDAD:\n';
  t += sep + '\n';
  summaryReport.forEach(item => {
    t += `UNIDAD: ${item.numeroUnidad} - ${item.modelo || '—'}\n`;
    t += `PLACAS: ${item.placas || 'Sin placas'}\n`;
    t += `ESTADO: ${item.estado || '—'}\n`;
    t += `TOTAL CARGAS: ${item.count}\n`;
    t += `INVERSIÓN: $${item.totalMonto.toLocaleString()} MXN\n`;
    if (item.ultimaCargaFecha) {
      const d = new Date(item.ultimaCargaFecha);
      t += `ÚLTIMA CARGA: ${d.toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit', year: 'numeric' })}\n`;
    }
    t += sep + '\n';
  });

  return t;
}

function descargarReporte(texto, timeFilter) {
  const nombre = `ReporteFlota_${FILTER_UPPER[timeFilter] || timeFilter}_${new Date().toISOString().slice(0, 10)}.txt`;
  const blob = new Blob([texto], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  a.click();
  URL.revokeObjectURL(url);
}

const formatFecha = (fechaStr) => {
  if (!fechaStr) return null;
  const d = new Date(fechaStr);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });
};

const ESTADO_STYLES = {
  Activo: 'bg-emerald-50 text-emerald-600',
  'En Ruta': 'bg-blue-50 text-blue-600',
  Mantenimiento: 'bg-amber-50 text-amber-600',
  Inactivo: 'bg-slate-100 text-slate-500',
};

const SummaryPage = ({
  summaryReport,
  totals,
  unidades,
  cotos = [],
  filteredConsumos = [],
  filteredConsumosCount,
  timeFilter,
  setTimeFilter,
  onViewUnitDatabase,
}) => {
  const [submodule, setSubmodule] = useState('porVehiculo');

  const maxMonto = summaryReport.length
    ? Math.max(...summaryReport.map(r => r.totalMonto), 1)
    : 1;

  const reportByCoto = useMemo(() => {
    const byCoto = new Map();
    const add = (cotoId, codigo, monto, unitId) => {
      const key = cotoId ?? 'sin-coto';
      if (!byCoto.has(key)) {
        byCoto.set(key, { cotoId, codigo: codigo || 'Sin coto', totalMonto: 0, unitIds: new Set(), count: 0 });
      }
      const row = byCoto.get(key);
      row.totalMonto += Number(monto) || 0;
      if (unitId) row.unitIds.add(unitId);
      row.count += 1;
    };
    filteredConsumos.forEach(c => {
      const coto = c.cotoId != null ? cotos.find(co => co.id === c.cotoId) : null;
      add(c.cotoId ?? null, coto?.codigo ?? null, c.montoMXN, c.unitId);
    });
    return Array.from(byCoto.values()).map(r => ({
      ...r,
      unitIds: Array.from(r.unitIds),
    })).sort((a, b) => b.totalMonto - a.totalMonto);
  }, [filteredConsumos, cotos]);

  return (
    <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 max-w-6xl">
      {/* Filtro + KPIs */}
      <div className="flex flex-col lg:flex-row lg:items-stretch gap-4">
        <div className="shrink-0 flex flex-col gap-2">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
            Período
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {(['todo', 'semana', 'mes', 'año']).map(t => (
              <button
                key={t}
                type="button"
                onClick={() => setTimeFilter(t)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-smooth text-left focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 ${
                  timeFilter === t
                    ? 'bg-blue-50 border-blue-400 text-blue-700 shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Calendar size={16} className="shrink-0" />
                <span className="font-bold text-xs uppercase tracking-wide">
                  {PERIOD_LABELS[t]}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                const texto = buildReporteTexto(summaryReport, totals, filteredConsumosCount, timeFilter);
                descargarReporte(texto, timeFilter);
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-smooth focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
              title="Descargar reporte en texto (.txt)"
            >
              <Download size={16} className="shrink-0" />
              <span className="font-bold text-xs uppercase tracking-wide">TXT</span>
            </button>
            <button
              type="button"
              onClick={async () => {
                try {
                  const { exportReportePDF } = await import('../utils/exportReportePDF');
                  await exportReportePDF(summaryReport, totals, filteredConsumosCount, timeFilter);
                } catch (error) {
                  console.error('Error al generar PDF:', error);
                  alert(error.message || 'Error al generar el PDF. Ejecuta en la carpeta del proyecto: npm install');
                }
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-red-50 hover:border-red-200 hover:text-red-700 transition-smooth focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
              title="Descargar reporte en PDF con gráfico"
            >
              <FileDown size={16} className="shrink-0" />
              <span className="font-bold text-xs uppercase tracking-wide">Exportar PDF</span>
            </button>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3 min-w-0">
          <StatCard
            icon={<DollarSign size={18} />}
            color="blue"
            label="Gasto Total"
            value={`$${totals.monto.toLocaleString()} MXN`}
            compact
          />
          <StatCard
            icon={<Truck size={18} />}
            color="emerald"
            label="Unidades Activas"
            value={unidades.length}
            compact
          />
          <StatCard
            icon={<FileText size={18} />}
            color="purple"
            label="Cargas"
            value={filteredConsumosCount}
            compact
          />
        </div>
      </div>

      {/* Submódulos de resumen */}
      <div>
        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">
          Resúmenes
        </p>
        <div className="flex flex-wrap gap-2">
          {SUBMODULES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSubmodule(id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-smooth focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 ${
                submodule === id
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Icon size={18} className="shrink-0" />
              <span className="font-bold text-xs">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 1. Por vehículo */}
      {submodule === 'porVehiculo' && (
        <div className="animate-in fade-in duration-200">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">
            Por vehículo
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-3">
            {summaryReport.map(item => {
              const unit = unidades.find(u => u.id === item.id);
              const pct = maxMonto > 0 ? (item.totalMonto / maxMonto) * 100 : 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => unit && onViewUnitDatabase && onViewUnitDatabase(unit)}
                  className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-3 text-left transition-smooth hover:shadow-md hover:border-blue-200 hover:bg-blue-50/30 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 group"
                >
                  <div className="flex items-start justify-between gap-1.5 mb-1">
                    <span className="bg-slate-900 text-white text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shrink-0">
                      {item.numeroUnidad}
                    </span>
                    <span className={`text-[7px] font-black uppercase px-1 py-0.5 rounded ${ESTADO_STYLES[item.estado] || ESTADO_STYLES.Inactivo}`}>
                      {item.estado || '—'}
                    </span>
                  </div>
                  <p className="font-bold text-slate-800 text-xs truncate mb-0.5" title={item.modelo}>
                    {item.modelo}
                  </p>
                  <p className="text-[10px] text-slate-500 truncate mb-0.5" title={item.placas}>
                    {item.placas || 'Sin placas'}
                  </p>
                  <p className="text-[8px] text-slate-400 mb-1">
                    {item.ultimaCargaFecha
                      ? `Últ. carga: ${formatFecha(item.ultimaCargaFecha)}`
                      : 'Sin cargas'}
                  </p>
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="font-black text-blue-600 text-xs tabular-nums">
                      ${item.totalMonto.toLocaleString()}
                    </span>
                    <span className="text-[8px] font-bold text-slate-400">{item.count} carga{item.count !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="mt-1.5 h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(pct, 2)}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. Gráfica comparativa */}
      {submodule === 'grafica' && (
        <div className="animate-in fade-in duration-200 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden transition-smooth hover:shadow-md">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
            <BarChart3 size={18} className="text-slate-400" />
            <h2 className="font-black text-[10px] uppercase tracking-widest text-slate-400">
              Comparativa general · Inversión por vehículo
            </h2>
          </div>
          <div className="p-5">
            {summaryReport.length === 0 ? (
              <p className="text-slate-400 text-xs font-medium text-center py-8">
                No hay datos en el período seleccionado.
              </p>
            ) : (
              <div className="flex items-end justify-between gap-2 min-h-[200px]">
                {summaryReport.map(item => {
                  const unit = unidades.find(u => u.id === item.id);
                  const heightPct = maxMonto > 0 ? (item.totalMonto / maxMonto) * 100 : 0;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (unit && onViewUnitDatabase) onViewUnitDatabase(unit);
                      }}
                      className="flex-1 flex flex-col items-center gap-2 min-w-0 group cursor-pointer"
                    >
                      <span
                        className="text-[10px] font-bold text-slate-500 group-hover:text-blue-600 transition-colors truncate w-full text-center"
                        title={`${item.placas} · $${item.totalMonto.toLocaleString()}`}
                      >
                        {item.numeroUnidad}
                      </span>
                      <div className="w-full flex flex-col items-center justify-end flex-1 max-h-[160px] min-h-[80px]">
                        <div
                          className="w-full max-w-[40px] rounded-t-lg bg-gradient-to-t from-blue-600 to-blue-500 group-hover:from-blue-500 group-hover:to-blue-400 transition-all duration-300 shadow-sm"
                          style={{
                            height: `${heightPct}%`,
                            minHeight: item.totalMonto > 0 ? '10px' : '0',
                          }}
                          title={`$${item.totalMonto.toLocaleString()} MXN`}
                        />
                      </div>
                      <span className="text-[9px] font-bold text-slate-500 tabular-nums group-hover:text-slate-700">
                        ${(item.totalMonto / 1000).toFixed(0)}k
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. $ por coto y vehículos involucrados */}
      {submodule === 'porCoto' && (
        <div className="animate-in fade-in duration-200">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">
            Inversión por coto y vehículos involucrados
          </p>
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            {reportByCoto.length === 0 ? (
              <p className="text-slate-400 text-xs font-medium text-center py-12 px-4">
                No hay cargas con coto asignado en el período. Asigna coto en los registros de consumo para ver el desglose aquí.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-[9px] font-black text-slate-400 uppercase tracking-wider">Coto</th>
                      <th className="px-4 py-3 text-[9px] font-black text-slate-400 uppercase tracking-wider text-right">Total $ MXN</th>
                      <th className="px-4 py-3 text-[9px] font-black text-slate-400 uppercase tracking-wider">Cargas</th>
                      <th className="px-4 py-3 text-[9px] font-black text-slate-400 uppercase tracking-wider">Vehículos involucrados</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {reportByCoto.map((row, idx) => {
                      const vehiculos = row.unitIds
                        .map(uid => unidades.find(u => u.id === uid))
                        .filter(Boolean)
                        .map(u => u.numeroUnidad || u.modelo || `ID ${u.id}`);
                      return (
                        <tr key={row.cotoId ?? `sin-coto-${idx}`} className="hover:bg-slate-50/50">
                          <td className="px-4 py-3">
                            <span className="font-bold text-slate-800 text-sm">{row.codigo}</span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <span className="font-black text-blue-600 tabular-nums">${row.totalMonto.toLocaleString()}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-xs font-medium text-slate-600">{row.count} carga{row.count !== 1 ? 's' : ''}</span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap gap-1.5">
                              {row.unitIds.map((unitId, i) => {
                                const u = unidades.find(un => un.id === unitId);
                                const label = u ? (u.numeroUnidad || u.modelo || `ID ${u.id}`) : `ID ${unitId}`;
                                return (
                                  <button
                                    key={`${unitId}-${i}`}
                                    type="button"
                                    onClick={() => u && onViewUnitDatabase && onViewUnitDatabase(u)}
                                    className="px-2 py-1 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-bold hover:bg-blue-100 hover:text-blue-700 transition-smooth"
                                  >
                                    {label}
                                  </button>
                                );
                              })}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SummaryPage;
