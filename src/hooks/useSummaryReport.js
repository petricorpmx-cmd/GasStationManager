import { useMemo } from 'react';

export function useSummaryReport(unidades, filteredConsumos) {
  const summaryReport = useMemo(() => {
    return unidades.map(unit => {
      const unitConsumos = filteredConsumos.filter(c => c.unitId === unit.id);
      const totalMonto = unitConsumos.reduce((acc, curr) => acc + Number(curr.montoMXN), 0);
      const fechasOrdenadas = unitConsumos
        .map(c => c.fecha)
        .filter(Boolean)
        .sort((a, b) => new Date(b) - new Date(a));
      const ultimaCargaFecha = fechasOrdenadas[0] || null;
      return {
        ...unit,
        totalMonto,
        count: unitConsumos.length,
        ultimaCargaFecha,
      };
    });
  }, [unidades, filteredConsumos]);

  const totals = useMemo(() => {
    return summaryReport.reduce((acc, curr) => ({
      monto: acc.monto + curr.totalMonto
    }), { monto: 0 });
  }, [summaryReport]);

  return { summaryReport, totals };
}
