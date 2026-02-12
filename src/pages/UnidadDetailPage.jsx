import React, { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, FileImage, Gauge, Save, Pencil, Trash2, CheckCircle } from 'lucide-react';

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

/**
 * Página de base de datos de consumo de una unidad.
 * Izquierda: lista de registros (estilo Explorador).
 * Derecha: panel de vista previa editable del registro seleccionado.
 */
const UnidadDetailPage = ({ unitId, unidades, consumos, usuarios, onUpdateConsumo, onDeleteConsumo, onBack }) => {
  const [selectedId, setSelectedId] = useState(null);
  const [showConfirmSave, setShowConfirmSave] = useState(false);
  const [editForm, setEditForm] = useState({
    fecha: '',
    montoMXN: '',
    usuario: '',
    numeroTicket: '',
    ticketImg: null,
    odometroImg: null,
  });

  const unit = useMemo(() => unidades.find(u => u.id === unitId), [unidades, unitId]);
  const unitConsumos = useMemo(
    () =>
      consumos
        .filter(c => c.unitId === unitId)
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha)),
    [consumos, unitId]
  );
  const selectedConsumo = useMemo(
    () => (selectedId ? unitConsumos.find(c => c.id === selectedId) : null),
    [unitConsumos, selectedId]
  );

  useEffect(() => {
    if (selectedConsumo) {
      setEditForm({
        fecha: selectedConsumo.fecha || '',
        montoMXN: selectedConsumo.montoMXN != null ? String(selectedConsumo.montoMXN) : '',
        usuario: selectedConsumo.usuario || '',
        numeroTicket: selectedConsumo.numeroTicket || '',
        ticketImg: selectedConsumo.ticketImg || null,
        odometroImg: selectedConsumo.odometroImg || null,
      });
    }
  }, [selectedConsumo]);

  if (!unit) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-slate-500">Unidad no encontrada.</p>
        <button type="button" onClick={onBack} className="ml-4 text-blue-600 font-bold">Volver</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-11rem)] min-h-0 -m-8">
      {/* Barra superior: título + volver */}
      <div className="flex items-center gap-4 px-6 py-4 border-b border-slate-200 bg-white shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs uppercase tracking-wider"
        >
          <ArrowLeft size={18} />
          Volver
        </button>
        <div>
          <h1 className="font-black text-xs uppercase tracking-widest text-slate-400">Base de datos – Consumo</h1>
          <p className="font-bold text-lg text-slate-800">{unit.modelo}</p>
          <p className="text-xs font-medium text-slate-500">{unit.numeroUnidad}</p>
        </div>
      </div>

      {/* Contenido: lista (izq) + preview (der) */}
      <div className="flex flex-1 min-h-0 bg-slate-50">
        {/* Panel izquierdo: lista de registros */}
        <div className="w-[min(380px,40%)] border-r border-slate-200 bg-white flex flex-col min-w-0">
          <div className="px-3 py-2 border-b border-slate-100 bg-slate-50/80 shrink-0">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Registros</span>
          </div>
          <div className="flex-1 overflow-y-auto">
            {unitConsumos.length === 0 ? (
              <p className="p-6 text-sm text-slate-500 text-center">Sin registros de carga para esta unidad.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {unitConsumos.map(c => (
                  <li
                    key={c.id}
                    className={`flex items-stretch border-l-2 ${
                      selectedId === c.id ? 'bg-blue-50 border-blue-500' : 'border-transparent hover:bg-slate-50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(c.id)}
                      className="flex-1 min-w-0 text-left px-4 py-3 transition-colors"
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{c.fecha}</span>
                        <span className="font-black text-blue-600 text-sm">${Number(c.montoMXN || 0).toLocaleString()} MXN</span>
                      </div>
                      <p className="text-xs font-bold text-slate-700">Folio: {c.numeroTicket || '—'}</p>
                      <p className="text-[10px] text-slate-500 font-medium">{c.usuario || '—'}</p>
                    </button>
                    <div className="flex items-center gap-0.5 pr-2 py-2 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setSelectedId(c.id); }}
                        className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-blue-100 hover:text-blue-600 transition-colors"
                        title="Editar"
                        aria-label="Editar"
                      >
                        <Pencil size={14} />
                      </button>
                      {onDeleteConsumo && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (window.confirm('¿Eliminar este registro de carga?')) {
                              onDeleteConsumo(c.id);
                              if (selectedId === c.id) setSelectedId(null);
                            }
                          }}
                          className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-red-100 hover:text-red-600 transition-colors"
                          title="Eliminar"
                          aria-label="Eliminar"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Panel derecho: vista previa (estilo Explorador de Windows) */}
        <div className="flex-1 flex flex-col min-w-0 bg-slate-50/50">
          <div className="px-4 py-2 border-b border-slate-200 bg-white shrink-0">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Vista previa</span>
          </div>
          <div className="flex-1 overflow-y-auto p-8">
            {!selectedConsumo ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-slate-400">
                <FileImage size={48} className="mb-3 opacity-50" />
                <p className="text-sm font-medium">Seleccione un registro</p>
                <p className="text-xs">El detalle y las imágenes se mostrarán aquí.</p>
              </div>
            ) : (
              <div className="space-y-8 max-w-4xl">
                <div className="grid grid-cols-2 gap-4 text-base">
                  <div>
                    <label className="text-slate-400 font-bold uppercase text-sm block mb-1">Fecha</label>
                    <input
                      type="date"
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                      value={editForm.fecha}
                      onChange={e => setEditForm({ ...editForm, fecha: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 font-bold uppercase text-sm block mb-1">Monto (MXN)</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                      value={editForm.montoMXN}
                      onChange={e => setEditForm({ ...editForm, montoMXN: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 font-bold uppercase text-sm block mb-1">Operador</label>
                    {usuarios && usuarios.length > 0 ? (
                      <select
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                        value={editForm.usuario}
                        onChange={e => setEditForm({ ...editForm, usuario: e.target.value })}
                      >
                        <option value="">Seleccionar...</option>
                        {usuarios.map(u => (
                          <option key={u.id} value={u.nombre}>{u.nombre}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type="text"
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                        value={editForm.usuario}
                        onChange={e => setEditForm({ ...editForm, usuario: e.target.value })}
                        placeholder="Nombre del operador"
                      />
                    )}
                  </div>
                  <div className="col-span-2">
                    <label className="text-slate-400 font-bold uppercase text-sm block mb-1">Nº Ticket</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                      value={editForm.numeroTicket}
                      onChange={e => setEditForm({ ...editForm, numeroTicket: e.target.value })}
                      placeholder="Ej. TK-9011"
                    />
                  </div>
                </div>

                {/* Comprobante (izq) y Odómetro (der) lado a lado - editables */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3 min-w-0">
                      <FileImage size={20} className="text-slate-500 shrink-0" />
                      <span className="text-sm font-black text-slate-600 uppercase tracking-wider truncate">Comprobante de ticket</span>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-white min-h-[280px] flex flex-col items-center justify-center">
                      {editForm.ticketImg ? (
                        <img
                          src={editForm.ticketImg}
                          alt="Comprobante de ticket"
                          className="w-full h-auto max-h-64 object-contain object-top"
                        />
                      ) : (
                        <span className="text-slate-300 text-base font-medium">Sin imagen</span>
                      )}
                      <label className="mt-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-bold text-slate-600 cursor-pointer">
                        {editForm.ticketImg ? 'Cambiar imagen' : 'Subir imagen'}
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={async e => {
                            const file = e.target.files?.[0];
                            if (file?.type.startsWith('image/')) {
                              try {
                                const dataUrl = await readFileAsDataUrl(file);
                                setEditForm({ ...editForm, ticketImg: dataUrl });
                              } catch (err) { console.error(err); }
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                  <div className="overflow-visible">
                    <div className="flex items-center gap-2 mb-3 min-w-0">
                      <span className="flex shrink-0 w-6 h-6 items-center justify-center text-slate-500">
                        <Gauge size={22} strokeWidth={2} />
                      </span>
                      <span className="text-sm font-black text-slate-600 uppercase tracking-wider truncate">Fotografía de odómetro</span>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-white min-h-[280px] flex flex-col items-center justify-center">
                      {editForm.odometroImg ? (
                        <img
                          src={editForm.odometroImg}
                          alt="Odómetro"
                          className="w-full h-auto max-h-64 object-contain object-top"
                        />
                      ) : (
                        <span className="text-slate-300 text-base font-medium">Odómetro</span>
                      )}
                      <label className="mt-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-bold text-slate-600 cursor-pointer">
                        {editForm.odometroImg ? 'Cambiar imagen' : 'Subir imagen'}
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={async e => {
                            const file = e.target.files?.[0];
                            if (file?.type.startsWith('image/')) {
                              try {
                                const dataUrl = await readFileAsDataUrl(file);
                                setEditForm({ ...editForm, odometroImg: dataUrl });
                              } catch (err) { console.error(err); }
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {onUpdateConsumo && (
                  <button
                    type="button"
                    onClick={() => setShowConfirmSave(true)}
                    className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md"
                  >
                    <Save size={18} />
                    Guardar cambios
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {showConfirmSave && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden border border-slate-200/80">
            <div className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 text-blue-600 mb-5">
                <CheckCircle size={28} strokeWidth={2} />
              </div>
              <h3 className="font-black text-slate-800 text-sm uppercase tracking-wider mb-1">
                Guardar cambios
              </h3>
              <p className="text-slate-500 text-sm font-medium mb-6">
                ¿Seguro de guardar los cambios en este registro?
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowConfirmSave(false)}
                  className="flex-1 py-3.5 bg-slate-100 text-slate-600 font-bold text-xs uppercase tracking-wider rounded-2xl hover:bg-slate-200 transition-smooth focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onUpdateConsumo({
                      ...selectedConsumo,
                      fecha: editForm.fecha,
                      montoMXN: editForm.montoMXN === '' ? null : Number(editForm.montoMXN),
                      usuario: editForm.usuario || null,
                      numeroTicket: editForm.numeroTicket || null,
                      ticketImg: editForm.ticketImg,
                      odometroImg: editForm.odometroImg,
                    });
                    setShowConfirmSave(false);
                  }}
                  className="flex-1 py-3.5 bg-blue-600 text-white font-bold text-xs uppercase tracking-wider rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-smooth focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
                >
                  Sí, guardar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UnidadDetailPage;
