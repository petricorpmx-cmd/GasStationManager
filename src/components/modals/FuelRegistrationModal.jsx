import React from 'react';
import { X, FileImage, Gauge } from 'lucide-react';
import { FormGroup } from '../ui';

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const FuelRegistrationModal = ({
  isOpen,
  onClose,
  currentFuelRegistration,
  setCurrentFuelRegistration,
  unidades,
  usuarios,
  cotos,
  onSubmit,
}) => {
  const handleFileChange = async (e, field) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setCurrentFuelRegistration({ ...currentFuelRegistration, [field]: dataUrl });
    } catch (err) {
      console.error('Error al leer la imagen:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in duration-200 my-8 max-h-[90vh] flex flex-col">
        <div className="px-8 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 shrink-0">
          <h2 className="font-black text-slate-800 uppercase text-xs tracking-widest">
            Nueva Carga
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-smooth focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
            type="button"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>
        </div>
        <form onSubmit={onSubmit} className="p-8 space-y-4 overflow-y-auto flex-1 min-h-0">
          <FormGroup label="Unidad">
            <select
              required
              className="w-full px-4 py-3 bg-slate-100 border-none rounded-2xl outline-none text-sm font-bold"
              value={currentFuelRegistration.unitId ?? ''}
              onChange={e =>
                setCurrentFuelRegistration({
                  ...currentFuelRegistration,
                  unitId: e.target.value ? Number(e.target.value) : null,
                })
              }
            >
              <option value="">Seleccionar unidad...</option>
              {unidades.map(u => (
                <option key={u.id} value={u.id}>
                  {u.numeroUnidad} – {u.modelo}
                </option>
              ))}
            </select>
          </FormGroup>
          <FormGroup label="Coto">
            <select
              className="w-full px-4 py-3 bg-slate-100 border-none rounded-2xl outline-none text-sm font-bold"
              value={currentFuelRegistration.cotoId ?? ''}
              onChange={e =>
                setCurrentFuelRegistration({
                  ...currentFuelRegistration,
                  cotoId: e.target.value ? Number(e.target.value) : null,
                })
              }
            >
              <option value="">Seleccionar coto...</option>
              {(cotos || []).map(c => (
                <option key={c.id} value={c.id}>
                  {c.codigo}
                </option>
              ))}
            </select>
          </FormGroup>
          <div className="grid grid-cols-2 gap-4">
            <FormGroup label="Fecha">
              <input
                required
                type="date"
                className="w-full px-4 py-3 bg-slate-100 border-none rounded-2xl outline-none text-sm font-bold"
                value={currentFuelRegistration.fecha}
                onChange={e =>
                  setCurrentFuelRegistration({ ...currentFuelRegistration, fecha: e.target.value })
                }
              />
            </FormGroup>
            <FormGroup label="Monto MXN">
              <input
                required
                type="number"
                className="w-full px-4 py-3 bg-slate-100 border-none rounded-2xl outline-none text-sm font-bold"
                value={currentFuelRegistration.montoMXN}
                onChange={e =>
                  setCurrentFuelRegistration({
                    ...currentFuelRegistration,
                    montoMXN: e.target.value,
                  })
                }
              />
            </FormGroup>
          </div>
          <FormGroup label="Número de Ticket">
            <input
              required
              type="text"
              className="w-full px-4 py-3 bg-slate-100 border-none rounded-2xl outline-none text-sm font-bold"
              value={currentFuelRegistration.numeroTicket}
              onChange={e =>
                setCurrentFuelRegistration({
                  ...currentFuelRegistration,
                  numeroTicket: e.target.value,
                })
              }
            />
          </FormGroup>
          <FormGroup label="Operador">
            <select
              required
              className="w-full px-4 py-3 bg-slate-100 border-none rounded-2xl outline-none text-sm font-bold"
              value={currentFuelRegistration.usuario}
              onChange={e =>
                setCurrentFuelRegistration({
                  ...currentFuelRegistration,
                  usuario: e.target.value,
                })
              }
            >
              <option value="">Seleccionar...</option>
              {usuarios.map(u => (
                <option key={u.id} value={u.nombre}>
                  {u.nombre}
                </option>
              ))}
            </select>
          </FormGroup>

          <FormGroup label="Adjuntar comprobante de ticket">
            <label className="flex items-center gap-3 w-full px-4 py-3 bg-slate-100 rounded-2xl cursor-pointer hover:bg-slate-200/80 transition-colors border-2 border-dashed border-slate-200 hover:border-slate-300">
              <FileImage size={20} className="text-slate-500 shrink-0" />
              <span className="text-sm font-bold text-slate-600 truncate">
                {currentFuelRegistration.ticketImg ? 'Comprobante adjunto' : 'Elegir imagen...'}
              </span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={e => handleFileChange(e, 'ticketImg')}
              />
            </label>
          </FormGroup>

          <FormGroup label="Adjuntar fotografía de odómetro">
            <label className="flex items-center gap-3 w-full px-4 py-3 bg-slate-100 rounded-2xl cursor-pointer hover:bg-slate-200/80 transition-colors border-2 border-dashed border-slate-200 hover:border-slate-300">
              <Gauge size={20} className="text-slate-500 shrink-0" />
              <span className="text-sm font-bold text-slate-600 truncate">
                {currentFuelRegistration.odometroImg ? 'Odómetro adjunto' : 'Elegir imagen...'}
              </span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={e => handleFileChange(e, 'odometroImg')}
              />
            </label>
          </FormGroup>

          <div className="pt-4 flex gap-3">
            <button
              type="submit"
              className="flex-1 py-4 bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-500/20"
            >
              Guardar Registro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FuelRegistrationModal;
