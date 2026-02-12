import React from 'react';

const NavItem = ({ icon, label, active, isOpen, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`relative w-full flex items-center gap-3 pl-4 pr-3 py-3 rounded-xl transition-smooth focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
      active
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
    }`}
  >
    {active && (
      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-white/90 rounded-r-full" aria-hidden />
    )}
    <span className={`shrink-0 flex items-center justify-center w-9 h-9 rounded-lg ${active ? 'bg-white/15' : 'bg-white/5'}`}>
      {icon}
    </span>
    {isOpen && <span className="font-bold text-xs uppercase tracking-wider truncate">{label}</span>}
  </button>
);

export default NavItem;
