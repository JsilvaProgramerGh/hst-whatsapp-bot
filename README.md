# HST Global Store | Bot de WhatsApp Business Cloud API

Backend en Node.js + Express para atender clientes por WhatsApp, cotizar guantes de nitrilo con IVA 15%, guardar leads en Supabase y mostrar seguimiento comercial en un panel admin protegido por contrasena.

## Estado actual

El proyecto ya queda armado con:

- webhook GET y POST para WhatsApp Cloud API
- validacion de payload y firma de Meta
- prevencion de duplicados por `message_id`
- flujo comercial inicial para distribuidores y negocios
- cotizacion automatica con IVA Ecuador 15%
- persistencia en Supabase
- panel admin con proteccion por `ADMIN_PASSWORD`
- scripts de validacion y pruebas operativas
- seeds de productos y datos demo

## Estructura

```text
.
├─ .env.example
├─ package.json
├─ README.md
├─ PRODUCTION_CHECKLIST.md
├─ SETUP_MANUAL.md
├─ public/admin/
├─ scripts/
├─ sql/
├─ src/
└─ tests/
```

## Variables de entorno

Revisa [`.env.example`](C:/Users/julia/OneDrive/Documentos/New%20project/.env.example).

Variables principales:

- `PORT`
- `VERIFY_TOKEN`
- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`
- `WHATSAPP_API_VERSION`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_PASSWORD`
- `OPENAI_API_KEY`
- `BOT_OWNER_PHONE`
- `MOCK_EXTERNAL_SERVICES`

## Scripts disponibles

- `npm run validate:env`
- `npm run test:supabase`
- `npm run test:quote`
- `npm run test:health`
- `npm run simulate:webhook`
- `npm test`
- `npm start`
- `npm run dev`

## Instalacion local

1. Instala dependencias:

```powershell
npm install
```

2. Crea `.env` a partir de [`.env.example`](C:/Users/julia/OneDrive/Documentos/New%20project/.env.example):

```powershell
Copy-Item .env.example .env
```

3. Completa tus credenciales reales.

4. Ejecuta SQL en Supabase:

- [sql/schema.sql](C:/Users/julia/OneDrive/Documentos/New%20project/sql/schema.sql)
- [sql/seed_products.sql](C:/Users/julia/OneDrive/Documentos/New%20project/sql/seed_products.sql)
- Opcional: [sql/seed_demo_leads.sql](C:/Users/julia/OneDrive/Documentos/New%20project/sql/seed_demo_leads.sql)

5. Valida y arranca:

```powershell
npm run validate:env
npm test
npm start
```

6. Revisa:

- [http://localhost:3000/health](http://localhost:3000/health)
- [http://localhost:3000/admin](http://localhost:3000/admin)

### Modo local sin cuentas externas

Si solo quieres validar el flujo tecnico sin Meta ni Supabase reales, puedes usar:

```powershell
$env:MOCK_EXTERNAL_SERVICES="true"
npm start
```

En ese modo:

- WhatsApp saliente se simula
- la persistencia usa memoria temporal
- `npm run simulate:webhook` sirve para smoke testing local

## Endpoints principales

- `GET /`
- `GET /health`
- `GET /webhook`
- `POST /webhook`
- `POST /api/admin/auth/login`
- `GET /api/admin/dashboard`
- `GET /api/admin/leads/:phone/conversation`
- `PATCH /api/admin/leads/:id/status`

Los endpoints `/api/admin/*` requieren header:

```text
x-admin-password: TU_ADMIN_PASSWORD
```

## Flujo comercial

### Inicio

El bot responde con menu principal cuando el cliente escribe `Hola` o un saludo equivalente.

Botones:

- `Distribuir`
- `Mi negocio`
- `Ver catalogo`

### Distribuir

Secuencia:

1. producto
2. color
3. ciudad
4. cantidad de cajas
5. talla
6. nombre o empresa
7. cotizacion automatica

### Mi negocio

Sectores:

- Clinica / laboratorio
- Restaurante / alimentos
- Tattoo / estetica
- Industrial / mecanica
- Otro

### Handoff humano

Se activa cuando el cliente:

- escribe `asesor`
- escribe `humano`
- escribe `vendedor`
- pulsa `Hablar con asesor`

El bot pausa sus respuestas por `HUMAN_HANDOFF_MINUTES`.

## Cotizacion

Formula:

```text
subtotal = precio * cantidad
iva = subtotal * 0.15
total = subtotal + iva
```

Ejemplo demo:

- Producto: `Guantes nitrilo 4 um celeste`
- Cantidad: `25 cajas`
- Subtotal: `$116.75`
- IVA 15%: `$17.51`
- Total: `$134.26`

## Panel admin

Disponible en [public/admin/index.html](C:/Users/julia/OneDrive/Documentos/New%20project/public/admin/index.html) servido desde `/admin`.

Incluye:

- login basico por contrasena
- lista de leads
- filtro por estado
- detalle de conversacion
- cambio de estado a `atendido`
- metricas del dia

## Seguridad aplicada

- variables sensibles en `.env`
- validacion de firma `X-Hub-Signature-256` si configuras `META_APP_SECRET`
- rate limit global basico
- logs JSON con `requestId`
- manejo centralizado de errores
- deduplicacion de mensajes
- panel admin protegido por `ADMIN_PASSWORD`

## Deploy

Puedes desplegar en Railway, Render o VPS con:

```powershell
npm install
npm start
```

Luego usa la URL publica HTTPS para Meta:

```text
https://tu-dominio.com/webhook
```

## Archivos de apoyo

- Guia manual paso a paso: [SETUP_MANUAL.md](C:/Users/julia/OneDrive/Documentos/New%20project/SETUP_MANUAL.md)
- Checklist de salida a produccion: [PRODUCTION_CHECKLIST.md](C:/Users/julia/OneDrive/Documentos/New%20project/PRODUCTION_CHECKLIST.md)

## PASOS MANUALES OBLIGATORIOS PARA JULIAN

Solo queda manual lo que requiere acceso a tus cuentas o credenciales privadas:

1. Crear la app en Meta Developers y habilitar WhatsApp Cloud API.
2. Copiar desde Meta tu `Phone Number ID`, `Access Token`, `WhatsApp Business Account ID` y `App Secret`.
3. Crear el proyecto real en Supabase.
4. Copiar `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` reales a `.env`.
5. Definir una `ADMIN_PASSWORD` real en `.env`.
6. Ejecutar en Supabase los archivos SQL del proyecto.
7. Publicar el backend en Railway, Render o tu VPS.
8. Configurar en Meta la URL HTTPS real del webhook y verificarla con `VERIFY_TOKEN`.
9. Probar desde un numero de WhatsApp real o de sandbox que el bot responde y guarda leads.
