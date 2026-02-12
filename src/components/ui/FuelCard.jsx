import React from 'react';
import { Fuel } from 'lucide-react';

const FuelCard = ({ unidad, onAdd, onViewHistory }) => (
  <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm">
    <div className="flex items-center gap-4 mb-6">
      <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
        <Fuel size={20} />
      </div>
      <div>
        <h3 className="font-black text-slate-800 text-xs truncate w-32 tracking-tight">
          {unidad.modelo}
        </h3>
        <p className="text-[9px] text-slate-400 font-black">{unidad.numeroUnidad}</p>
      </div>
    </div>
    <div className="space-y-2">
      <button
        onClick={onViewHistory}
        className="w-full py-3 bg-slate-50 rounded-xl text-[10px] font-black uppercase text-slate-500 hover:bg-slate-100 transition-colors"
      >
        Ver Historial
      </button>
      <button
        onClick={onAdd}
        className="w-full py-3 bg-blue-600 rounded-xl text-[10px] font-black uppercase text-white hover:bg-blue-700 shadow-lg shadow-blue-500/10"
      >
        Registrar Carga
      </button>
    </div>
  </div>
);

export default FuelCard;
