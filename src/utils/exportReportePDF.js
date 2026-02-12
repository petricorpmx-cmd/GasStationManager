const FILTER_UPPER = { semana: 'SEMANA', mes: 'MES', año: 'AÑO' };

/**
 * Dibuja el gráfico de barras comparativo en un canvas y devuelve su data URL.
 */
function drawBarChartCanvas(summaryReport, maxMonto) {
  const w = 520;
  const h = 220;
  const padding = { top: 28, right: 20, bottom: 36, left: 44 };
  const chartW = w - padding.left - padding.right;
  const chartH = h - padding.top - padding.bottom;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);

  if (!summaryReport.length || maxMonto <= 0) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Sin datos en el período', w / 2, h / 2);
    return canvas.toDataURL('image/png');
  }

  const n = summaryReport.length;
  const barGap = 4;
  const barTotalW = chartW / n;
  const barW = Math.max(8, Math.min(24, barTotalW - barGap));

  ctx.font = '10px sans-serif';
  ctx.fillStyle = '#475569';

  summaryReport.forEach((item, i) => {
    const x = padding.left + i * barTotalW + (barTotalW - barW) / 2;
    const heightPct = maxMonto > 0 ? item.totalMonto / maxMonto : 0;
    const barHeight = Math.max(2, heightPct * chartH);
    const y = padding.top + chartH - barHeight;

    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(x, y, barW, barHeight);

    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    ctx.fillText(String(item.numeroUnidad), x + barW / 2, h - padding.bottom + 14);
  });

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Comparativa · Inversión por vehículo (MXN)', w / 2, 14);

  return canvas.toDataURL('image/png');
}

/**
 * Genera y descarga el PDF del reporte de flota con gráfico y tabla.
 */
export async function exportReportePDF(summaryReport, totals, filteredConsumosCount, timeFilter) {
  let jsPDF;
  try {
    const mod = await import('jspdf');
    jsPDF = mod.default ?? mod.jsPDF;
    await import('jspdf-autotable');
  } catch (e) {
    throw new Error('Para exportar PDF instala las dependencias: npm install jspdf jspdf-autotable');
  }
  const doc = new jsPDF('p', 'mm', 'a4');
  const ahora = new Date();
  const fechaGen = ahora.toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'medium' });
  const filterLabel = FILTER_UPPER[timeFilter] || timeFilter.toUpperCase();

  let y = 18;

  doc.setFontSize(16);
  doc.setFont(undefined, 'bold');
  doc.text('REPORTE DE FLOTA', 14, y);
  y += 8;

  doc.setFontSize(10);
  doc.setFont(undefined, 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(`Filtro: ${filterLabel}  ·  Generado: ${fechaGen}`, 14, y);
  y += 12;

  doc.setTextColor(0, 0, 0);
  doc.setFont(undefined, 'bold');
  doc.setFontSize(11);
  doc.text('Resumen general', 14, y);
  y += 6;
  doc.setFont(undefined, 'normal');
  doc.setFontSize(10);
  doc.text(`Inversión total: $${totals.monto.toLocaleString()} MXN`, 14, y);
  y += 5;
  doc.text(`Registros realizados: ${filteredConsumosCount}`, 14, y);
  y += 5;
  const conCargas = summaryReport.filter(u => u.count > 0).length;
  doc.text(`Unidades con cargas en período: ${conCargas}`, 14, y);
  y += 10;

  const maxMonto = summaryReport.length ? Math.max(...summaryReport.map(r => r.totalMonto), 1) : 1;
  const chartDataUrl = drawBarChartCanvas(summaryReport, maxMonto);
  doc.addImage(chartDataUrl, 'PNG', 14, y, 180, 76);
  y += 82;

  if (y > 250) {
    doc.addPage();
    y = 18;
  }

  doc.setFont(undefined, 'bold');
  doc.setFontSize(11);
  doc.text('Desglose por unidad', 14, y);
  y += 8;

  const tableData = summaryReport.map(item => [
    item.numeroUnidad,
    item.modelo || '—',
    item.placas || 'Sin placas',
    String(item.count),
    `$${item.totalMonto.toLocaleString()}`,
  ]);

  doc.autoTable({
    startY: y,
    head: [['Unidad', 'Modelo', 'Placas', 'Cargas', 'Inversión (MXN)']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [51, 65, 85], fontSize: 9 },
    bodyStyles: { fontSize: 8 },
    columnStyles: {
      0: { cellWidth: 22 },
      1: { cellWidth: 45 },
      2: { cellWidth: 35 },
      3: { cellWidth: 18 },
      4: { cellWidth: 35 },
    },
    margin: { left: 14 },
  });

  const nombre = `ReporteFlota_${filterLabel}_${ahora.toISOString().slice(0, 10)}.pdf`;
  doc.save(nombre);
}
