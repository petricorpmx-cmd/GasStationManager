# Desplegar el Backend en Azure App Service

Esta guía te lleva paso a paso para desplegar el backend en Azure y que la aplicación funcione 24/7 sin depender de tu PC.

---

## Paso 1: Crear el Web App (App Service) en Azure

1. Entra a [portal.azure.com](https://portal.azure.com).
2. Busca **"App Services"** y haz clic en **"+ Create"**.
3. Configura:
   - **Subscription**: tu suscripción.
   - **Resource group**: usa el mismo (`rg-fleet-test`).
   - **Name**: `fleet-api` (o el nombre que prefieras; debe ser único).
   - **Publish**: **Code**.
   - **Runtime stack**: **Node 20 LTS**.
   - **Operating System**: **Linux**.
   - **Region**: la misma que tu base de datos (ej. West US 2).
   - **Pricing plan**: **Free F1** o **Basic B1** (Free tiene límites).
4. Haz clic en **Review + create** y luego **Create**.

---

## Paso 2: Configurar variables de entorno (Base de datos)

1. Cuando termine el despliegue, entra al recurso **App Service**.
2. Menú izquierdo → **Settings** → **Configuration** → **Application settings**.
3. Haz clic en **"+ New application setting"** y añade:

| Name | Value |
|------|-------|
| `DB_SERVER` | `fleet-innam-sql.database.windows.net` |
| `DB_NAME` | `FleetInnam` |
| `DB_USER` | `fleetadmin` |
| `DB_PASSWORD` | *tu contraseña de la base de datos* |
| `DB_PORT` | `1433` |
| `NODE_ENV` | `production` |
| `WEBSITE_NODE_DEFAULT_VERSION` | `~20` |

4. Haz clic en **Save** y confirma.

> **Importante**: El firewall de Azure SQL debe tener **"Allow Azure services"** activado para que el App Service pueda conectarse.

---

## Paso 3: Obtener el Publish Profile

1. En tu App Service, haz clic en **"Get publish profile"** (arriba).
2. Se descargará un archivo `.PublishSettings`.
3. Ábrelo con un editor de texto y **copia todo el contenido**.

---

## Paso 4: Añadir secretos en GitHub

1. Ve a tu repositorio en GitHub: `https://github.com/petricorpmx-cmd/GasStationManager`
2. **Settings** → **Secrets and variables** → **Actions**.
3. Haz clic en **"New repository secret"**.
4. Crea el secreto:
   - **Name**: `AZURE_WEBAPP_PUBLISH_PROFILE`
   - **Value**: pega todo el contenido del archivo Publish Profile.
5. Haz clic en **Add secret**.

6. Crea una variable (no secreto):
   - **Settings** → **Secrets and variables** → **Actions** → pestaña **Variables**.
   - **"New repository variable"**.
   - **Name**: `AZURE_WEBAPP_NAME`
   - **Value**: `fleet-api` (o el nombre que usaste en el Paso 1).

---

## Paso 5: Configurar la URL del API en el frontend

Para que el frontend desplegado use el backend en Azure:

1. En GitHub → tu repositorio → **Settings** → **Secrets and variables** → **Actions** → pestaña **Variables**.
2. Haz clic en **"New repository variable"**.
3. Añade:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://fleet-api.azurewebsites.net` (reemplaza con la URL real de tu App Service).

4. Haz push de cualquier cambio al repo para que el frontend se vuelva a desplegar con la nueva URL del API.

> La URL del backend es algo como `https://fleet-api.azurewebsites.net` (sin barra final).

---

## Paso 6: Desplegar el backend

1. Haz push de los cambios al repositorio (el workflow ya está creado).
2. O dispara manualmente: **Actions** → **Deploy Backend to Azure App Service** → **Run workflow**.
3. Espera a que termine el despliegue (unos minutos).

---

## Paso 7: Probar

1. Abre la URL de tu **Static Web App** (frontend).
2. Inicia sesión con `juan@empresa.com` / `123456`.
3. Los datos deberían cargarse desde Azure SQL a través del backend desplegado.

---

## Resumen de URLs

| Componente | URL ejemplo |
|------------|-------------|
| Frontend (Static Web App) | `https://fleet-innam-test.azurestaticapps.net` |
| Backend (App Service) | `https://fleet-api.azurewebsites.net` |
| Health check del API | `https://fleet-api.azurewebsites.net/api/health` |

---

## Solución de problemas

- **Error de conexión a base de datos**: Revisa que "Allow Azure services" esté activado en el firewall del SQL Server.
- **404 en el API**: Verifica que el despliegue haya terminado y que la URL del backend sea correcta.
- **CORS**: El backend ya tiene CORS habilitado para cualquier origen. Si tienes problemas, revisa la configuración en `server.js`.
