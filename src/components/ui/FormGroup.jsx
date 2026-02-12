import React from 'react';

const FormGroup = ({ label, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">
      {label}
    </label>
    {children}
  </div>
);

export default FormGroup;
