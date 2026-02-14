# Configuración de Base de Datos Azure SQL

Esta guía te lleva paso a paso para crear la base de datos en Azure y conectarla con el backend.

---

## Paso 1: Crear Azure SQL Database en el Portal

1. Entra en [portal.azure.com](https://portal.azure.com) e inicia sesión.
2. Busca **"SQL databases"** y haz clic en **Create**.
3. Configura:
   - **Subscription**: tu suscripción.
   - **Resource group**: usa el mismo que tu Static Web App (ej. `rg-fleet-test`) o crea uno nuevo.
   - **Database name**: `FleetInnam`
   - **Server**: crea uno nuevo si no tienes.
     - **Server name**: `fleet-innam-sql` (debe ser único globalmente).
     - **Location**: la misma que tu app (ej. East US).
     - **Authentication**: SQL authentication.
     - **Login**: `fleetadmin` (o el que prefieras).
     - **Password**: crea una contraseña segura y **guárdala**.
   - **Want to use SQL elastic pool?**: No
   - **Compute + storage**: Basic (para pruebas) o Standard S0.
4. Haz clic en **Review + create** y luego **Create**.

---

## Paso 2: Permitir acceso a tu IP

Por defecto Azure bloquea conexiones externas. Debes permitir tu IP:

1. Ve al recurso **SQL Server** (no la base de datos).
2. Menú izquierdo → **Security** → **Networking**.
3. En **Firewall rules**:
   - **Allow Azure services**: Yes
   - **Add your client IPv4 address**: haz clic para añadir tu IP actual.
   - Guarda los cambios.

> Si despliegas el backend en Azure (App Service), la opción "Allow Azure services" permitirá la conexión desde allí.

---

## Paso 3: Ejecutar el esquema SQL

1. Instala **Azure Data Studio** o **SQL Server Management Studio** (o usa la consulta del portal).
2. Conecta a tu servidor con:
   - **Server**: `fleet-innam-sql.database.windows.net`
   - **Authentication**: SQL Login
   - **User**: el que configuraste (ej. `fleetadmin`)
   - **Password**: la contraseña que creaste
   - **Database**: `FleetInnam`
3. Abre el archivo `database/schema.sql` de este proyecto.
4. Ejecuta todo el contenido (crea tablas e inserta datos de ejemplo).

---

## Paso 4: Configurar el backend

1. En la carpeta `backend`, crea un archivo `.env` (copia de `.env.example`):

```powershell
cd backend
copy .env.example .env
```

2. Edita `.env` con tus datos reales:

```
DB_SERVER=fleet-innam-sql.database.windows.net
DB_NAME=FleetInnam
DB_USER=fleetadmin
DB_PASSWORD=tu-contraseña-segura
DB_PORT=1433
PORT=3001
```

> **Importante**: Nunca subas `.env` a GitHub. Ya está en `.gitignore`.

3. Instala dependencias y arranca el API:

```powershell
npm install
npm run dev
```

4. Prueba el endpoint: `http://localhost:3001/api/health`  
   Debería devolver: `{"status":"ok","database":"connected"}`

---

## Paso 5: Conectar el frontend

Para que la app React use la base de datos:

1. Crea un archivo `.env` en la **raíz del proyecto** (donde está `package.json`):

```
VITE_API_URL=http://localhost:3001
```

2. En producción (Azure), usa la URL de tu API desplegada:

```
VITE_API_URL=https://tu-api.azurewebsites.net
```

3. El frontend debe llamar a los endpoints `/api/unidades`, `/api/usuarios`, etc.  
   (Esto requiere actualizar el código del frontend para usar la API en lugar de `initialState`.)

---

## Resumen de recursos

| Recurso        | Nombre ejemplo     |
|----------------|--------------------|
| SQL Server     | fleet-innam-sql    |
| Database       | FleetInnam         |
| Usuario        | fleetadmin         |
| Puerto         | 1433               |

---

## Desplegar el backend en Azure

Para tener el API en la nube:

1. Crea un **Azure App Service** (Web App) con Node.js.
2. Configura las variables de entorno (DB_SERVER, DB_NAME, etc.) en Configuration → Application settings.
3. Despliega el código del backend (GitHub Actions o despliegue manual desde la carpeta `backend`).
4. Asegúrate de que el firewall del SQL Server permita conexiones desde Azure (Allow Azure services = Yes).
