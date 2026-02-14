import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

import express from 'express';
import cors from 'cors';
import { getPool } from './db.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// --- Unidades ---
app.get('/api/unidades', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query(
      'SELECT id, numeroUnidad, modelo, placas, estado FROM Unidades ORDER BY numeroUnidad'
    );
    res.json(result.recordset);
  } catch (err) {
    console.error('GET /api/unidades:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/unidades', async (req, res) => {
  try {
    const { numeroUnidad, modelo, placas, estado } = req.body;
    const pool = await getPool();
    const result = await pool.request()
      .input('numeroUnidad', numeroUnidad)
      .input('modelo', modelo || '')
      .input('placas', placas || '')
      .input('estado', estado || 'Activo')
      .query(
        `INSERT INTO Unidades (numeroUnidad, modelo, placas, estado)
         OUTPUT INSERTED.id, INSERTED.numeroUnidad, INSERTED.modelo, INSERTED.placas, INSERTED.estado
         VALUES (@numeroUnidad, @modelo, @placas, @estado)`
      );
    res.status(201).json(result.recordset[0]);
  } catch (err) {
    console.error('POST /api/unidades:', err);
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/unidades/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { numeroUnidad, modelo, placas, estado } = req.body;
    const pool = await getPool();
    await pool.request()
      .input('id', parseInt(id, 10))
      .input('numeroUnidad', numeroUnidad)
      .input('modelo', modelo)
      .input('placas', placas || '')
      .input('estado', estado)
      .query(
        `UPDATE Unidades SET numeroUnidad=@numeroUnidad, modelo=@modelo, placas=@placas, estado=@estado WHERE id=@id`
      );
    res.json({ ok: true });
  } catch (err) {
    console.error('PUT /api/unidades:', err);
    res.status(500).json({ error: err.message });
  }
});

// --- Usuarios ---
app.get('/api/usuarios', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query(
      'SELECT id, nombre, departamento, email, passwordHash as password FROM Usuarios ORDER BY nombre'
    );
    res.json(result.recordset);
  } catch (err) {
    console.error('GET /api/usuarios:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/usuarios', async (req, res) => {
  try {
    const { nombre, departamento, email, password } = req.body;
    const pool = await getPool();
    const result = await pool.request()
      .input('nombre', nombre)
      .input('departamento', departamento || '')
      .input('email', email)
      .input('passwordHash', password || '')
      .query(
        `INSERT INTO Usuarios (nombre, departamento, email, passwordHash)
         OUTPUT INSERTED.id, INSERTED.nombre, INSERTED.departamento, INSERTED.email, INSERTED.passwordHash as password
         VALUES (@nombre, @departamento, @email, @passwordHash)`
      );
    res.status(201).json(result.recordset[0]);
  } catch (err) {
    console.error('POST /api/usuarios:', err);
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, departamento, email, password } = req.body;
    const pool = await getPool();
    const r = pool.request()
      .input('id', parseInt(id, 10))
      .input('nombre', nombre)
      .input('departamento', departamento || '')
      .input('email', email);
    if (password) {
      r.input('passwordHash', password);
      await r.query('UPDATE Usuarios SET nombre=@nombre, departamento=@departamento, email=@email, passwordHash=@passwordHash WHERE id=@id');
    } else {
      await r.query('UPDATE Usuarios SET nombre=@nombre, departamento=@departamento, email=@email WHERE id=@id');
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('PUT /api/usuarios:', err);
    res.status(500).json({ error: err.message });
  }
});

// --- Cotos ---
app.get('/api/cotos', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query(
      'SELECT id, codigo FROM Cotos ORDER BY codigo'
    );
    res.json(result.recordset);
  } catch (err) {
    console.error('GET /api/cotos:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/cotos', async (req, res) => {
  try {
    const { codigo } = req.body;
    const pool = await getPool();
    const result = await pool.request()
      .input('codigo', codigo)
      .query(
        `INSERT INTO Cotos (codigo)
         OUTPUT INSERTED.id, INSERTED.codigo
         VALUES (@codigo)`
      );
    res.status(201).json(result.recordset[0]);
  } catch (err) {
    console.error('POST /api/cotos:', err);
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/cotos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { codigo } = req.body;
    const pool = await getPool();
    await pool.request()
      .input('id', parseInt(id, 10))
      .input('codigo', codigo)
      .query('UPDATE Cotos SET codigo=@codigo WHERE id=@id');
    res.json({ ok: true });
  } catch (err) {
    console.error('PUT /api/cotos:', err);
    res.status(500).json({ error: err.message });
  }
});

// --- Consumos ---
app.get('/api/consumos', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query(
      `SELECT id, unitId, cotoId, fecha, usuario, montoMXN, litros, numeroTicket, ticketImg, odometroImg
       FROM Consumos ORDER BY fecha DESC, id DESC`
    );
    res.json(result.recordset);
  } catch (err) {
    console.error('GET /api/consumos:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/consumos', async (req, res) => {
  try {
    const { unitId, cotoId, fecha, usuario, montoMXN, litros, numeroTicket, ticketImg, odometroImg } = req.body;
    const pool = await getPool();
    const result = await pool.request()
      .input('unitId', parseInt(unitId, 10))
      .input('cotoId', cotoId ? parseInt(cotoId, 10) : null)
      .input('fecha', fecha)
      .input('usuario', usuario || '')
      .input('montoMXN', parseFloat(montoMXN) || 0)
      .input('litros', litros != null ? parseFloat(litros) : null)
      .input('numeroTicket', numeroTicket || '')
      .input('ticketImg', ticketImg || null)
      .input('odometroImg', odometroImg || null)
      .query(
        `INSERT INTO Consumos (unitId, cotoId, fecha, usuario, montoMXN, litros, numeroTicket, ticketImg, odometroImg)
         OUTPUT INSERTED.id, INSERTED.unitId, INSERTED.cotoId, INSERTED.fecha, INSERTED.usuario,
                INSERTED.montoMXN, INSERTED.litros, INSERTED.numeroTicket, INSERTED.ticketImg, INSERTED.odometroImg
         VALUES (@unitId, @cotoId, @fecha, @usuario, @montoMXN, @litros, @numeroTicket, @ticketImg, @odometroImg)`
      );
    res.status(201).json(result.recordset[0]);
  } catch (err) {
    console.error('POST /api/consumos:', err);
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/consumos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { unitId, cotoId, fecha, usuario, montoMXN, litros, numeroTicket, ticketImg, odometroImg } = req.body;
    const pool = await getPool();
    await pool.request()
      .input('id', parseInt(id, 10))
      .input('unitId', parseInt(unitId, 10))
      .input('cotoId', cotoId ? parseInt(cotoId, 10) : null)
      .input('fecha', fecha)
      .input('usuario', usuario || '')
      .input('montoMXN', parseFloat(montoMXN) || 0)
      .input('litros', litros != null ? parseFloat(litros) : null)
      .input('numeroTicket', numeroTicket || '')
      .input('ticketImg', ticketImg || null)
      .input('odometroImg', odometroImg || null)
      .query(
        `UPDATE Consumos SET unitId=@unitId, cotoId=@cotoId, fecha=@fecha, usuario=@usuario,
         montoMXN=@montoMXN, litros=@litros, numeroTicket=@numeroTicket, ticketImg=@ticketImg, odometroImg=@odometroImg
         WHERE id=@id`
      );
    res.json({ ok: true });
  } catch (err) {
    console.error('PUT /api/consumos:', err);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/consumos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await getPool();
    await pool.request().input('id', parseInt(id, 10)).query('DELETE FROM Consumos WHERE id=@id');
    res.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/consumos:', err);
    res.status(500).json({ error: err.message });
  }
});

// Health check
app.get('/api/health', async (req, res) => {
  try {
    await getPool();
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(503).json({ status: 'error', database: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Fleet API escuchando en http://localhost:${PORT}`);
});
