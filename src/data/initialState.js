const sampleTicket = "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=500";
const sampleOdo = "https://images.unsplash.com/photo-1594392174827-6a92e48e1f0e?q=80&w=500";

export const initialUnidades = [
  { id: 1, numeroUnidad: 'U-1', modelo: 'FORD 350', placas: '', estado: 'Activo' },
  { id: 2, numeroUnidad: 'U-2', modelo: 'VAGON EXPRESS', placas: '', estado: 'Activo' },
  { id: 3, numeroUnidad: 'U-3', modelo: 'SUBURBAN', placas: '', estado: 'Activo' },
  { id: 4, numeroUnidad: 'U-4', modelo: 'JAC', placas: '', estado: 'Activo' },
  { id: 5, numeroUnidad: 'U-5', modelo: 'JAC', placas: '', estado: 'Activo' },
  { id: 6, numeroUnidad: 'U-6', modelo: 'TRACTO', placas: '', estado: 'Activo' },
  { id: 7, numeroUnidad: 'U-7', modelo: 'FRONTIER', placas: '', estado: 'Activo' },
  { id: 8, numeroUnidad: 'U-8', modelo: 'CAMRY T', placas: '', estado: 'Activo' },
  { id: 9, numeroUnidad: 'U-9', modelo: 'FRONTIER', placas: '', estado: 'Activo' },
  { id: 10, numeroUnidad: 'U-10', modelo: 'COROLLA', placas: '', estado: 'Activo' },
  { id: 11, numeroUnidad: 'U-11', modelo: 'RAM', placas: '', estado: 'Activo' },
  { id: 12, numeroUnidad: 'U-12', modelo: 'TRACTO', placas: '', estado: 'Activo' },
  { id: 13, numeroUnidad: 'U-13', modelo: 'TARJETA', placas: '', estado: 'Activo' },
  { id: 14, numeroUnidad: 'U-14', modelo: 'VAGON CHEVROLET', placas: '', estado: 'Activo' },
  { id: 15, numeroUnidad: 'U-15', modelo: 'SUBURBAN', placas: '', estado: 'Activo' },
  { id: 16, numeroUnidad: 'U-16', modelo: 'NAYO', placas: '', estado: 'Activo' },
  { id: 17, numeroUnidad: 'U-17', modelo: 'DUTY', placas: '', estado: 'Activo' },
  { id: 18, numeroUnidad: 'U-18', modelo: 'LOBO', placas: '', estado: 'Activo' },
  { id: 19, numeroUnidad: 'U-19', modelo: 'X- TRAIL', placas: '', estado: 'Activo' },
  { id: 20, numeroUnidad: 'U-20', modelo: 'F250 INNAM', placas: '', estado: 'Activo' },
  { id: 21, numeroUnidad: 'U-21', modelo: 'Tarjeta Puebla', placas: '', estado: 'Activo' },
  { id: 22, numeroUnidad: 'U-22', modelo: 'Rav 4', placas: '', estado: 'Activo' },
  { id: 23, numeroUnidad: 'U-23', modelo: 'Hilux', placas: '', estado: 'Activo' },
  { id: 24, numeroUnidad: 'U-24', modelo: 'Vagon Expres 4', placas: '', estado: 'Activo' },
];

export const initialUsuarios = [
  { id: 1, nombre: 'Juan Pérez', departamento: 'Logística', email: 'juan@empresa.com', password: '123456' },
  { id: 2, nombre: 'María García', departamento: 'Mantenimiento', email: 'maria@empresa.com', password: '123456' },
];

export const initialCotos = [
  { id: 1, codigo: 'P2025_174' },
  { id: 2, codigo: 'P2025_097' },
  { id: 3, codigo: 'P2026_018' },
  { id: 4, codigo: 'P205_414' },
  { id: 5, codigo: 'P2025_411' },
];

export const initialConsumos = [
  { id: 101, unitId: 1, cotoId: 1, fecha: '2024-05-20', usuario: 'Juan Pérez', montoMXN: 2500, litros: 120, numeroTicket: 'TK-8821', ticketImg: sampleTicket, odometroImg: sampleOdo },
  { id: 102, unitId: 1, cotoId: 2, fecha: '2024-05-22', usuario: 'Juan Pérez', montoMXN: 1800, litros: 85, numeroTicket: 'TK-8950', ticketImg: sampleTicket, odometroImg: sampleOdo },
  { id: 103, unitId: 2, cotoId: 1, fecha: '2024-05-21', usuario: 'María García', montoMXN: 3200, litros: 150, numeroTicket: 'TK-9011', ticketImg: sampleTicket, odometroImg: sampleOdo },
];

export const emptyFuelRegistration = {
  unitId: null,
  cotoId: null,
  fecha: new Date().toISOString().split('T')[0],
  usuario: '',
  montoMXN: '',
  numeroTicket: '',
  ticketImg: null,
  odometroImg: null,
};
