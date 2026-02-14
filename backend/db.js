import sql from 'mssql';

function getConfig() {
  return {
    server: process.env.DB_SERVER || 'localhost',
    database: process.env.DB_NAME || 'FleetInnam',
    user: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
    options: {
      encrypt: true,
      trustServerCertificate: process.env.NODE_ENV !== 'production',
    },
    port: parseInt(process.env.DB_PORT || '1433', 10),
  };
}

let pool = null;

export async function getPool() {
  if (pool) return pool;
  pool = await sql.connect(getConfig());
  return pool;
}

export async function query(text, params = {}) {
  const p = await getPool();
  const request = p.request();
  for (const [key, value] of Object.entries(params)) {
    request.input(key, value);
  }
  return request.query(text);
}
