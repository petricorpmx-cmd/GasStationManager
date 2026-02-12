import { useMemo } from 'react';

export function useFilteredConsumos(consumos, timeFilter) {
  return useMemo(() => {
    if (timeFilter === 'todo') return consumos;
    const now = new Date();
    return consumos.filter(c => {
      const date = new Date(c.fecha);
      if (timeFilter === 'semana') {
        const diff = (now - date) / (1000 * 60 * 60 * 24);
        return diff <= 7;
      }
      if (timeFilter === 'mes') {
        return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
      }
      return date.getFullYear() === now.getFullYear();
    });
  }, [consumos, timeFilter]);
}
