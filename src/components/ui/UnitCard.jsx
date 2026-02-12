import React from 'react';
import { Truck } from 'lucide-react';

const UnitCard = ({ unidad }) => (
  <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden group">
    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all mb-4">
      <Truck size={24} />
    </div>
    <h3 className="font-black text-slate-800 text-sm mb-1">{unidad.modelo}</h3>
    <p className="text-xs text-slate-400 font-bold mb-4">{unidad.placas}</p>
    <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
      <span className="text-[9px] font-black uppercase text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg tracking-widest">
        {unidad.estado}
      </span>
      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
        {unidad.numeroUnidad}
      </span>
    </div>
  </div>
);

export default UnitCard;
