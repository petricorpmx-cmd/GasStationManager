import React, { useState } from 'react';
import { Truck, Mail, Lock, LogIn } from 'lucide-react';

const LoginPage = ({ usuarios, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const emailNorm = email.trim().toLowerCase();
    if (!emailNorm || !password) {
      setError('Ingresa correo y contraseña.');
      return;
    }
    const user = usuarios.find(
      u => u.email && u.email.trim().toLowerCase() === emailNorm && u.password === password
    );
    if (user) {
      onLogin(user);
    } else {
      setError('Correo o contraseña incorrectos.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          <div className="px-8 pt-10 pb-2 text-center border-b border-slate-100">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/30 mb-4">
              <Truck size={32} />
            </div>
            <h1 className="text-xl font-black text-slate-800 uppercase tracking-tight">
              FLEET INNAM
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Gestión de flota vehicular
            </p>
          </div>
          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            {error && (
              <div className="px-4 py-3 rounded-xl bg-red-50 text-red-700 text-sm font-medium">
                {error}
              </div>
            )}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">
                Correo electrónico
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-100 border-0 rounded-2xl text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">
                Contraseña
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-100 border-0 rounded-2xl text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-lg shadow-blue-600/25 transition-smooth focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
            >
              <LogIn size={18} />
              Entrar
            </button>
          </form>
        </div>
        <p className="text-center text-slate-500 text-xs mt-6">
          Accede con el correo y contraseña de tu usuario.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
