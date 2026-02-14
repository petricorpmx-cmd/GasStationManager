import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { FormGroup } from '../ui';

const AddUnitModal = ({ isOpen, onClose, onSave, nextConsecutivo }) => {
  const [modelo, setModelo] = useState('');
  const [matricula, setMatricula] = useState('');

  useEffect(() => {
    if (isOpen) {
      setModelo('');
      setMatricula('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onSave({
        numeroUnidad: `U-${nextConsecutivo}`,
        modelo: modelo.trim(),
        placas: matricula.trim(),
        estado: 'Activo',
      });
      onClose();
    } catch (_) {}
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in duration-200">
        <div className="px-8 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-black text-slate-800 uppercase text-xs tracking-widest">
            Añadir unidad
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
        <form onSubmit={handleSubmit} className="p-8 space-y-4">
          <FormGroup label={`Consecutivo (Unidad #${nextConsecutivo})`}>
            <div className="w-full px-4 py-3 bg-slate-100 rounded-2xl text-sm font-bold text-slate-500">
              U-{nextConsecutivo}
            </div>
          </FormGroup>
          <FormGroup label="Modelo">
            <input
              required
              type="text"
              placeholder="Ej. FORD 350, FRONTIER..."
              className="w-full px-4 py-3 bg-slate-100 border-none rounded-2xl outline-none text-sm font-bold placeholder:text-slate-400"
              value={modelo}
              onChange={e => setModelo(e.target.value)}
            />
          </FormGroup>
          <FormGroup label="Matrícula">
            <input
              type="text"
              placeholder="Pendiente"
              className="w-full px-4 py-3 bg-slate-100 border-none rounded-2xl outline-none text-sm font-bold placeholder:text-slate-400"
              value={matricula}
              onChange={e => setMatricula(e.target.value)}
            />
          </FormGroup>
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-4 bg-slate-100 text-slate-600 font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-slate-200"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 py-4 bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-500/20"
            >
              Guardar unidad
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUnitModal;
