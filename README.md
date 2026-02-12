# Fleet Admin - Gestión de Flota y Auditoría de Consumo

Aplicación React para el control operativo de flota vehicular: unidades, consumo de combustible y reportes por período (semana, mes, año).

## Estructura del proyecto

```
src/
├── App.jsx                 # Layout principal, estado global y enrutado por pestañas
├── main.jsx
├── index.css
├── data/
│   └── initialState.js     # Datos iniciales (unidades, usuarios, consumos)
├── hooks/
│   ├── useFilteredConsumos.js   # Filtrado temporal (semana/mes/año)
│   └── useSummaryReport.js      # Cálculo de resumen y totales
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx
│   │   └── NavItem.jsx
│   ├── ui/
│   │   ├── StatCard.jsx
│   │   ├── UnitCard.jsx
│   │   ├── FuelCard.jsx
│   │   ├── FormGroup.jsx
│   │   └── index.js
│   └── modals/
│       ├── FuelRegistrationModal.jsx
│       └── HistoryPanel.jsx
└── pages/
    ├── SummaryPage.jsx     # Resumen con widgets y tabla por unidad
    ├── UnidadesPage.jsx
    ├── ConsumoPage.jsx
    ├── UsuariosPage.jsx
    └── index.js
```

## Requisitos

- Node.js 18+
- npm o yarn

## Instalación y ejecución

```bash
cd "GasStationManager"
npm install
npm run dev
```

Abre en el navegador la URL que indique Vite (por ejemplo `http://localhost:5173`).

## Scripts

- `npm run dev` — Servidor de desarrollo con Vite
- `npm run build` — Build de producción
- `npm run preview` — Vista previa del build

## Tecnologías

- React 18
- Vite
- Tailwind CSS
- Lucide React (iconos)

## Despliegue

Para desplegar en Azure y usar GitHub como control de versiones, consulta **[DEPLOYMENT.md](./DEPLOYMENT.md)**.
