# Guía de Despliegue: GitHub + Azure

Esta guía te ayudará a subir el proyecto a GitHub y desplegarlo en Azure como entorno de prueba.

---

## Parte 1: GitHub (Control de Versiones)

### 1.1 Inicializar Git (si aún no está inicializado)

```powershell
cd "g:\My Drive\Rolando Martinez\9.-Aplicaciones web\GasStationManager"
git init
```

### 1.2 Crear el repositorio en GitHub

1. Ve a [github.com](https://github.com) e inicia sesión.
2. Haz clic en **New repository** (o el botón **+** → **New repository**).
3. Configura:
   - **Repository name**: `GasStationManager` (o el nombre que prefieras)
   - **Description**: "Fleet INNAM - Gestión de Flota (test)"
   - **Visibility**: Private o Public
   - **NO** marques "Add a README" ni otros archivos (el proyecto ya tiene contenido).
4. Haz clic en **Create repository**.

### 1.3 Conectar y subir tu código

GitHub te mostrará comandos similares a estos. Usa tu propia URL del repositorio:

```powershell
git add .
git commit -m "Initial commit: Fleet INNAM - Gestión de Flota"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/GasStationManager.git
git push -u origin main
```

> Sustituye `TU-USUARIO` por tu nombre de usuario de GitHub.

Si te pide autenticación, usa un **Personal Access Token (PAT)** en lugar de la contraseña:
- GitHub → Settings → Developer settings → Personal access tokens → Generate new token.

---

## Parte 2: Azure Static Web Apps (Frontend de Prueba)

Para un despliegue rápido del frontend, usa **Azure Static Web Apps**.

### 2.1 Crear el recurso en Azure

1. Entra en [portal.azure.com](https://portal.azure.com).
2. Busca **Static Web Apps** y crea uno nuevo.
3. Configura:
   - **Subscription**: tu suscripción.
   - **Resource group**: crea uno nuevo (ej. `rg-fleet-test`).
   - **Name**: `fleet-innam-test` (o el nombre que prefieras).
   - **Plan type**: Free (para pruebas).
   - **Deployment source**: GitHub.
   - Conecta tu cuenta de GitHub y selecciona:
     - **Organization**: tu cuenta.
     - **Repository**: `GasStationManager`.
     - **Branch**: `main`.
   - **Build Preset**: Custom.
   - **App location**: `/`
   - **Output location**: `dist`
   - **API location**: (dejar vacío por ahora).
4. Haz clic en **Review + create** y luego **Create**.

### 2.2 Token de despliegue

Azure creará un **GitHub Action** en tu repositorio usando un secreto `AZURE_STATIC_WEB_APPS_API_TOKEN`. Si creaste el recurso desde el portal con GitHub conectado, esto se configura automáticamente.

### 2.3 Resultado

- Cada **push** a `main` dispara un despliegue.
- En unos minutos tendrás una URL como:  
  `https://fleet-innam-test.azurestaticapps.net`

---

## Parte 3: Base de Datos y Backend en Azure (Próximos pasos)

Cuando quieras pasar de datos locales a datos en la nube:

### 3.1 Base de datos

Opciones recomendadas:

| Servicio       | Uso sugerido                               |
|----------------|--------------------------------------------|
| **Azure SQL Database** | Relacional, transacciones complejas        |
| **Azure Cosmos DB**    | Flexible, escalable, JSON                  |
| **Azure Database for PostgreSQL** | Relacional, open source |

### 3.2 Backend API

Opciones:

| Servicio               | Uso sugerido                               |
|------------------------|--------------------------------------------|
| **Azure Functions**    | API serverless, escalado automático        |
| **Azure App Service**  | API tradicional con Node.js, .NET, etc.    |
| **Azure Static Web Apps + API** | API integrada en el mismo recurso (Azure Functions) |

### 3.3 Esquema sugerido (para más adelante)

Entidades actuales:

- **Unidades**: id, numeroUnidad, modelo, placas, estado
- **Usuarios**: id, nombre, departamento, email, password (hasheado)
- **Cotos**: id, codigo
- **Consumos**: id, unitId, cotoId, fecha, usuario, montoMXN, litros, numeroTicket, ticketImg, odometroImg

---

## Resumen rápido

| Paso | Acción |
|------|--------|
| 1 | `git init` y crear repo en GitHub |
| 2 | `git add .` → `git commit` → `git push` |
| 3 | Crear **Static Web App** en Azure conectado a GitHub |
| 4 | Esperar al primer despliegue automático |
| 5 | Probar la app en la URL de Azure |

---

## Archivos importantes creados para el despliegue

- `.github/workflows/azure-static-web-apps.yml` — GitHub Actions para CI/CD.
- `public/staticwebapp.config.json` — Configuración de rutas para Azure Static Web Apps.
- `.gitignore` — Excluye `node_modules`, `dist`, `.env`, etc.
