import { useState, useEffect, useCallback } from 'react';
import {
  initialUnidades,
  initialUsuarios,
  initialCotos,
  initialConsumos,
} from '../data/initialState';
import { isApiConfigured } from '../api/client';
import { api as apiEndpoints } from '../api/endpoints';

export function useFleetData() {
  const [unidades, setUnidades] = useState(initialUnidades);
  const [usuarios, setUsuarios] = useState(initialUsuarios);
  const [cotos, setCotos] = useState(initialCotos);
  const [consumos, setConsumos] = useState(initialConsumos);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadAll = useCallback(async () => {
    if (!isApiConfigured()) return;
    setLoading(true);
    setError(null);
    try {
      const [u, us, c, cons] = await Promise.all([
        apiEndpoints.unidades.getAll(),
        apiEndpoints.usuarios.getAll(),
        apiEndpoints.cotos.getAll(),
        apiEndpoints.consumos.getAll(),
      ]);
      setUnidades(u || []);
      setUsuarios(us || []);
      setCotos(c || []);
      setConsumos(cons || []);
    } catch (err) {
      setError(err.message);
      console.error('Error cargando datos:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const addUnidad = useCallback(async (newUnit) => {
    if (isApiConfigured()) {
      try {
        const created = await apiEndpoints.unidades.create(newUnit);
        setUnidades((prev) => [...prev, created]);
        return created;
      } catch (err) {
        console.error('Error añadiendo unidad:', err);
        throw err;
      }
    }
    const id = unidades.length > 0 ? Math.max(...unidades.map((u) => u.id), 0) + 1 : 1;
    const unit = { ...newUnit, id };
    setUnidades((prev) => [...prev, unit]);
    return unit;
  }, [unidades.length]);

  const updateUnidad = useCallback(async (id, data) => {
    if (isApiConfigured()) {
      try {
        await apiEndpoints.unidades.update(id, data);
        setUnidades((prev) =>
          prev.map((u) => (u.id === id ? { ...u, ...data } : u))
        );
      } catch (err) {
        console.error('Error actualizando unidad:', err);
        throw err;
      }
      return;
    }
    setUnidades((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...data } : u))
    );
  }, []);

  const addUsuario = useCallback(async (newUser) => {
    if (isApiConfigured()) {
      try {
        const created = await apiEndpoints.usuarios.create(newUser);
        setUsuarios((prev) => [...prev, created]);
        return created;
      } catch (err) {
        console.error('Error añadiendo usuario:', err);
        throw err;
      }
    }
    const id = usuarios.length > 0 ? Math.max(...usuarios.map((u) => u.id), 0) + 1 : 1;
    const user = { ...newUser, id };
    setUsuarios((prev) => [...prev, user]);
    return user;
  }, [usuarios.length]);

  const updateUsuario = useCallback(async (id, data) => {
    if (isApiConfigured()) {
      try {
        await apiEndpoints.usuarios.update(id, data);
        setUsuarios((prev) =>
          prev.map((u) => (u.id === id ? { ...u, ...data } : u))
        );
      } catch (err) {
        console.error('Error actualizando usuario:', err);
        throw err;
      }
      return;
    }
    setUsuarios((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...data } : u))
    );
  }, []);

  const addCoto = useCallback(async (newCoto) => {
    if (isApiConfigured()) {
      try {
        const created = await apiEndpoints.cotos.create(newCoto);
        setCotos((prev) => [...prev, created]);
        return created;
      } catch (err) {
        console.error('Error añadiendo coto:', err);
        throw err;
      }
    }
    const id = cotos.length > 0 ? Math.max(...cotos.map((c) => c.id), 0) + 1 : 1;
    const coto = { ...newCoto, id };
    setCotos((prev) => [...prev, coto]);
    return coto;
  }, [cotos.length]);

  const updateCoto = useCallback(async (id, data) => {
    if (isApiConfigured()) {
      try {
        await apiEndpoints.cotos.update(id, data);
        setCotos((prev) =>
          prev.map((c) => (c.id === id ? { ...c, ...data } : c))
        );
      } catch (err) {
        console.error('Error actualizando coto:', err);
        throw err;
      }
      return;
    }
    setCotos((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...data } : c))
    );
  }, []);

  const addConsumo = useCallback(async (record) => {
    if (isApiConfigured()) {
      try {
        const created = await apiEndpoints.consumos.create(record);
        setConsumos((prev) => [created, ...prev]);
        return created;
      } catch (err) {
        console.error('Error añadiendo consumo:', err);
        throw err;
      }
    }
    const id = Date.now();
    const consumo = { ...record, id };
    setConsumos((prev) => [consumo, ...prev]);
    return consumo;
  }, []);

  const updateConsumo = useCallback(async (updated) => {
    if (isApiConfigured()) {
      try {
        await apiEndpoints.consumos.update(updated.id, updated);
        setConsumos((prev) =>
          prev.map((c) => (c.id === updated.id ? updated : c))
        );
      } catch (err) {
        console.error('Error actualizando consumo:', err);
        throw err;
      }
      return;
    }
    setConsumos((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
  }, []);

  const deleteConsumo = useCallback(async (id) => {
    if (isApiConfigured()) {
      try {
        await apiEndpoints.consumos.delete(id);
        setConsumos((prev) => prev.filter((c) => c.id !== id));
      } catch (err) {
        console.error('Error eliminando consumo:', err);
        throw err;
      }
      return;
    }
    setConsumos((prev) => prev.filter((c) => c.id !== id));
  }, []);

  return {
    unidades,
    usuarios,
    cotos,
    consumos,
    loading,
    error,
    refresh: loadAll,
    addUnidad,
    updateUnidad,
    addUsuario,
    updateUsuario,
    addCoto,
    updateCoto,
    addConsumo,
    updateConsumo,
    deleteConsumo,
  };
}
