import React, { useState } from 'react';
import { X, FileImage, Gauge, Eye } from 'lucide-react';

const HistoryPanel = ({ selectedUnit, consumos, onClose }) => {
  const [popupConsumo, setPopupConsumo] = useState(null);

  if (!selectedUnit) return null;

  const unitConsumos = consumos
    .filter(c => c.unitId === selectedUnit.id)
    .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

  return (
    <>
      {/* Popup principal: toda la sección Base de datos - Consumo */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in duration-200"
          onClick={e => e.stopPropagation()}
        >
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/80 shrink-0">
            <div>
              <h2 className="font-black text-xs uppercase tracking-widest text-slate-400 mb-1">
                Base de datos – Consumo
              </h2>
              <p className="font-bold text-lg text-slate-800">{selectedUnit.modelo}</p>
              <p className="text-xs font-medium text-slate-500">{selectedUnit.numeroUnidad}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-slate-100 rounded-full hover:bg-slate-200"
              type="button"
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {unitConsumos.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-8">Sin registros de carga para esta unidad.</p>
            ) : (
              unitConsumos.map(c => (
                <div key={c.id} className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50 flex items-stretch">
                  <div className="flex-1 min-w-0 p-4">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{c.fecha}</span>
                      <span className="font-black text-blue-600 text-sm">${Number(c.montoMXN || 0).toLocaleString()} MXN</span>
                    </div>
                    <p className="text-xs font-bold text-slate-700">Folio: {c.numeroTicket || '—'}</p>
                    <p className="text-[10px] text-slate-500 font-medium">
                      {c.usuario || '—'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPopupConsumo(c)}
                    className="flex items-center justify-center px-4 bg-slate-100 hover:bg-blue-100 text-slate-500 hover:text-blue-600 transition-colors"
                    title="Ver detalle"
                  >
                    <Eye size={20} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Popup secundario: detalle de un registro (imágenes, etc.) */}
      {popupConsumo && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setPopupConsumo(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/80 shrink-0">
              <h3 className="font-black text-slate-800 text-sm uppercase tracking-wider">
                Detalle del registro — {popupConsumo.fecha}
              </h3>
              <button
                type="button"
                onClick={() => setPopupConsumo(null)}
                className="p-2 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600"
                aria-label="Cerrar"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-5">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-slate-400 font-bold uppercase text-xs">Fecha</span>
                  <p className="font-medium text-slate-800">{popupConsumo.fecha}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-xs">Monto</span>
                  <p className="font-medium text-slate-800">${Number(popupConsumo.montoMXN || 0).toLocaleString()} MXN</p>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-xs">Operador</span>
                  <p className="font-medium text-slate-800">{popupConsumo.usuario || '—'}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400 font-bold uppercase text-xs">Nº Ticket</span>
                  <p className="font-medium text-slate-800">{popupConsumo.numeroTicket || '—'}</p>
                </div>
              </div>

              {popupConsumo.ticketImg && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <FileImage size={18} className="text-slate-500" />
                    <span className="text-xs font-black text-slate-600 uppercase tracking-wider">Comprobante de ticket</span>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                    <img src={popupConsumo.ticketImg} alt="Comprobante de ticket" className="w-full h-auto max-h-80 object-contain object-top" />
                  </div>
                </div>
              )}

              {popupConsumo.odometroImg && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Gauge size={18} className="text-slate-500" />
                    <span className="text-xs font-black text-slate-600 uppercase tracking-wider">Fotografía de odómetro</span>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                    <img src={popupConsumo.odometroImg} alt="Odómetro" className="w-full h-auto max-h-80 object-contain object-top" />
                  </div>
                </div>
              )}

              {!popupConsumo.ticketImg && !popupConsumo.odometroImg && (
                <p className="text-sm text-slate-400 italic">Sin imágenes adjuntas en este registro.</p>
              )}

              <button
                type="button"
                onClick={() => setPopupConsumo(null)}
                className="w-full py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HistoryPanel;
