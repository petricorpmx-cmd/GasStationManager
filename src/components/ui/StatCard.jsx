import React from 'react';

const colorMap = {
  blue: 'bg-blue-50 text-blue-600',
  amber: 'bg-amber-50 text-amber-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  purple: 'bg-purple-50 text-purple-600',
};

const StatCard = ({ icon, color, label, value, compact }) => (
  <div className={`bg-white border border-slate-200/80 shadow-sm flex items-center transition-smooth hover:shadow-md hover:border-slate-200 hover:-translate-y-0.5 ${compact ? 'p-3 gap-3 rounded-xl' : 'p-6 gap-5 rounded-[2.5rem]'}`}>
    <div className={`${colorMap[color]} transition-smooth shrink-0 ${compact ? 'p-2 rounded-lg' : 'p-4 rounded-3xl'}`}>{icon}</div>
    <div className="min-w-0">
      <p className={`font-black text-slate-400 uppercase tracking-widest ${compact ? 'text-[9px] mb-0.5' : 'text-[10px] mb-1'}`}>{label}</p>
      <p className={`font-black text-slate-800 leading-none truncate ${compact ? 'text-sm' : 'text-lg'}`}>{value}</p>
    </div>
  </div>
);

export default StatCard;
