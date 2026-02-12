import React, { useState, useMemo, useEffect } from 'react';
import { Plus, Pencil, Check, X, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import AddUserModal from '../components/modals/AddUserModal';

const PAGE_SIZES = [5, 10, 25, 50];

const UsuariosPage = ({ usuarios, setUsuarios }) => {
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState({ nombre: '', departamento: '', email: '', newPassword: '' });
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const nextId = usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id), 0) + 1 : 1;

  const filteredUsuarios = useMemo(() => {
    if (!search.trim()) return usuarios;
    const q = search.trim().toLowerCase();
    return usuarios.filter(
      u =>
        (u.nombre && u.nombre.toLowerCase().includes(q)) ||
        (u.departamento && u.departamento.toLowerCase().includes(q)) ||
        (u.email && u.email.toLowerCase().includes(q))
    );
  }, [usuarios, search]);

  const totalFiltered = filteredUsuarios.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedUsuarios = useMemo(
    () => filteredUsuarios.slice(startIndex, startIndex + pageSize),
    [filteredUsuarios, startIndex, pageSize]
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, pageSize]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages]);

  const handleAddUser = (newUser) => {
    setUsuarios([...usuarios, { ...newUser, id: nextId }]);
  };

  const startEdit = (u) => {
    setEditingId(u.id);
    setEditRow({ nombre: u.nombre || '', departamento: u.departamento || '', email: u.email || '', newPassword: '' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditRow({ nombre: '', departamento: '', email: '', newPassword: '' });
  };

  const saveEdit = () => {
    if (editingId == null) return;
    const updated = {
      ...usuarios.find(u => u.id === editingId),
      nombre: editRow.nombre,
      departamento: editRow.departamento,
      email: editRow.email.trim().toLowerCase() || undefined,
    };
    if (editRow.newPassword.trim()) updated.password = editRow.newPassword;
    setUsuarios(usuarios.map(u => (u.id === editingId ? updated : u)));
    setEditingId(null);
    setEditRow({ nombre: '', departamento: '', email: '', newPassword: '' });
  };

  const pageNumbers = useMemo(() => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];
    let l;
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= safePage - delta && i <= safePage + delta)) {
        range.push(i);
      }
    }
    for (const i of range) {
      if (l) {
        if (i - l === 2) rangeWithDots.push(l + 1);
        else if (i - l !== 1) rangeWithDots.push('…');
      }
      rangeWithDots.push(i);
      l = i;
    }
    return rangeWithDots;
  }, [safePage, totalPages]);

  return (
    <div className="flex flex-col gap-3 h-[calc(100vh-11rem)] min-h-0">
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between shrink-0">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Buscar por nombre, departamento o correo..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
          />
          {search && (
            <button type="button" onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:bg-slate-100 hover:text-slate-600" aria-label="Limpiar búsqueda">
              <X size={14} />
            </button>
          )}
        </div>
        <button type="button" onClick={() => setAddModalOpen(true)} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-blue-700 shadow-md shrink-0">
          <Plus size={16} />
          Añadir usuario
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-0 flex-1">
        <div className="overflow-auto min-h-0 flex-1">
          <table className="w-full text-left table-fixed">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10 shrink-0">
              <tr>
                <th className="px-2 py-2 w-10 text-[9px] font-black text-slate-400 uppercase tracking-wider">#</th>
                <th className="px-2 py-2 text-[9px] font-black text-slate-400 uppercase tracking-wider min-w-0">Nombre</th>
                <th className="px-2 py-2 text-[9px] font-black text-slate-400 uppercase tracking-wider min-w-0">Departamento</th>
                <th className="px-2 py-2 text-[9px] font-black text-slate-400 uppercase tracking-wider min-w-0">Correo</th>
                <th className="px-2 py-2 w-14 text-right text-[9px] font-black text-slate-400 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedUsuarios.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500 text-xs">
                    {search ? 'Ningún usuario coincide con la búsqueda.' : 'No hay usuarios registrados.'}
                  </td>
                </tr>
              ) : (
                paginatedUsuarios.map((u, index) => (
                  <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-2 py-1.5">
                      <span className="text-xs font-bold text-slate-500">{startIndex + index + 1}</span>
                    </td>
                    <td className="px-2 py-1.5 min-w-0">
                      {editingId === u.id ? (
                        <input
                          type="text"
                          className="w-full px-2 py-1 bg-slate-100 rounded-lg text-xs font-bold border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                          value={editRow.nombre}
                          onChange={e => setEditRow({ ...editRow, nombre: e.target.value })}
                        />
                      ) : (
                        <span className="font-bold text-slate-800 text-xs truncate block">{u.nombre}</span>
                      )}
                    </td>
                    <td className="px-2 py-1.5 min-w-0">
                      {editingId === u.id ? (
                        <input
                          type="text"
                          className="w-full px-2 py-1 bg-slate-100 rounded-lg text-xs font-bold border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                          value={editRow.departamento}
                          onChange={e => setEditRow({ ...editRow, departamento: e.target.value })}
                        />
                      ) : (
                        <span className="text-xs font-medium text-slate-600 truncate block">{u.departamento}</span>
                      )}
                    </td>
                    <td className="px-2 py-1.5 min-w-0">
                      {editingId === u.id ? (
                        <div className="space-y-1">
                          <input
                            type="email"
                            placeholder="correo@ejemplo.com"
                            className="w-full px-2 py-1 bg-slate-100 rounded-lg text-xs font-bold border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                            value={editRow.email}
                            onChange={e => setEditRow({ ...editRow, email: e.target.value })}
                          />
                          <input
                            type="password"
                            placeholder="Nueva contraseña (dejar en blanco para no cambiar)"
                            className="w-full px-2 py-1 bg-slate-100 rounded-lg text-xs font-bold border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-400"
                            value={editRow.newPassword}
                            onChange={e => setEditRow({ ...editRow, newPassword: e.target.value })}
                          />
                        </div>
                      ) : (
                        <span className="text-xs font-medium text-slate-600 truncate block">{u.email || '—'}</span>
                      )}
                    </td>
                    <td className="px-2 py-1.5 text-right">
                      {editingId === u.id ? (
                        <div className="flex items-center justify-end gap-0.5">
                          <button type="button" onClick={saveEdit} className="p-1 rounded bg-emerald-100 text-emerald-600 hover:bg-emerald-200" aria-label="Guardar"><Check size={14} /></button>
                          <button type="button" onClick={cancelEdit} className="p-1 rounded bg-slate-100 text-slate-500 hover:bg-slate-200" aria-label="Cancelar"><X size={14} /></button>
                        </div>
                      ) : (
                        <button type="button" onClick={() => startEdit(u)} className="p-1 rounded bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-blue-600" aria-label="Editar"><Pencil size={14} /></button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalFiltered > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-50/90 border-t border-slate-100 shrink-0 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-500 font-bold uppercase tracking-wider">Mostrar</span>
              <select value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setCurrentPage(1); }} className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/30">
                {PAGE_SIZES.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
              <span className="text-slate-500 font-bold uppercase tracking-wider">por página</span>
            </div>
            <span className="text-slate-600 font-medium">
              {totalFiltered === 0 ? '0' : `${startIndex + 1}-${Math.min(startIndex + pageSize, totalFiltered)}`} de {totalFiltered}
            </span>
            <div className="flex items-center gap-0.5">
              <button type="button" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={safePage <= 1} className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:pointer-events-none" aria-label="Página anterior"><ChevronLeft size={16} /></button>
              {pageNumbers.map((p, i) => p === '…' ? <span key={`dot-${i}`} className="px-1 text-slate-400 font-bold">…</span> : <button key={p} type="button" onClick={() => setCurrentPage(p)} className={`min-w-[1.75rem] py-1 px-1 rounded-lg text-xs font-bold ${safePage === p ? 'bg-blue-600 text-white shadow' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>{p}</button>)}
              <button type="button" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={safePage >= totalPages} className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:pointer-events-none" aria-label="Página siguiente"><ChevronRight size={16} /></button>
            </div>
          </div>
        )}
      </div>

      <AddUserModal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} onSave={handleAddUser} />
    </div>
  );
};

export default UsuariosPage;
