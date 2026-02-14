-- =====================================================
-- Fleet INNAM - Esquema de Base de Datos (Azure SQL)
-- Ejecutar en Azure Data Studio o SQL Server Management Studio
-- conectado a tu instancia de Azure SQL Database
-- =====================================================

-- Tabla: Unidades (vehículos de la flota)
CREATE TABLE Unidades (
  id INT IDENTITY(1,1) PRIMARY KEY,
  numeroUnidad NVARCHAR(50) NOT NULL,
  modelo NVARCHAR(100) NOT NULL,
  placas NVARCHAR(20) DEFAULT '',
  estado NVARCHAR(50) DEFAULT 'Activo',
  createdAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Tabla: Usuarios (empleados que usan la app)
CREATE TABLE Usuarios (
  id INT IDENTITY(1,1) PRIMARY KEY,
  nombre NVARCHAR(150) NOT NULL,
  departamento NVARCHAR(100) DEFAULT '',
  email NVARCHAR(255) NOT NULL UNIQUE,
  passwordHash NVARCHAR(255) NOT NULL,
  createdAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Tabla: Cotos (códigos de combustible)
CREATE TABLE Cotos (
  id INT IDENTITY(1,1) PRIMARY KEY,
  codigo NVARCHAR(50) NOT NULL UNIQUE,
  createdAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Tabla: Consumos (registros de carga de combustible)
CREATE TABLE Consumos (
  id INT IDENTITY(1,1) PRIMARY KEY,
  unitId INT NOT NULL,
  cotoId INT NULL,
  fecha DATE NOT NULL,
  usuario NVARCHAR(150) NOT NULL,
  montoMXN DECIMAL(12,2) NOT NULL,
  litros DECIMAL(10,2) NULL,
  numeroTicket NVARCHAR(100) DEFAULT '',
  ticketImg NVARCHAR(MAX) NULL,
  odometroImg NVARCHAR(MAX) NULL,
  createdAt DATETIME2 DEFAULT GETUTCDATE(),
  FOREIGN KEY (unitId) REFERENCES Unidades(id) ON DELETE CASCADE,
  FOREIGN KEY (cotoId) REFERENCES Cotos(id) ON DELETE SET NULL
);

-- Índices para mejorar consultas
CREATE INDEX IX_Consumos_unitId ON Consumos(unitId);
CREATE INDEX IX_Consumos_fecha ON Consumos(fecha);
CREATE INDEX IX_Consumos_cotoId ON Consumos(cotoId);

-- Datos de ejemplo (opcional - para pruebas)
INSERT INTO Unidades (numeroUnidad, modelo, placas, estado) VALUES
  ('U-1', 'FORD 350', '', 'Activo'),
  ('U-2', 'VAGON EXPRESS', '', 'Activo'),
  ('U-3', 'SUBURBAN', '', 'Activo');

INSERT INTO Usuarios (nombre, departamento, email, passwordHash) VALUES
  ('Juan Pérez', 'Logística', 'juan@empresa.com', '123456'),  -- En producción, usar bcrypt
  ('María García', 'Mantenimiento', 'maria@empresa.com', '123456');

INSERT INTO Cotos (codigo) VALUES
  ('P2025_174'), ('P2025_097'), ('P2026_018'), ('P205_414'), ('P2025_411');

-- Consumos de ejemplo (después de tener unidades y cotos)
-- INSERT INTO Consumos (unitId, cotoId, fecha, usuario, montoMXN, litros, numeroTicket)
-- SELECT 1, 1, '2024-05-20', 'Juan Pérez', 2500, 120, 'TK-8821';
