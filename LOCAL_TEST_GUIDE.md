# LOCAL TEST GUIDE

Esta guia sirve para probar el proyecto localmente sin Meta real ni Supabase real.

## Objetivo

Usar:

```text
MOCK_EXTERNAL_SERVICES=true
```

Con esto:

- las respuestas hacia WhatsApp se simulan
- la base de datos usa memoria temporal
- puedes probar webhook, panel y `health` sin cuentas externas

## 1. Preparar variables temporales

En PowerShell ejecuta:

```powershell
$env:NODE_ENV="development"
$env:PORT="3000"
$env:APP_BASE_URL="http://localhost:3000"
$env:VERIFY_TOKEN="test"
$env:WHATSAPP_ACCESS_TOKEN="test"
$env:WHATSAPP_PHONE_NUMBER_ID="1234567890"
$env:WHATSAPP_API_VERSION="v22.0"
$env:SUPABASE_URL="https://example.supabase.co"
$env:SUPABASE_SERVICE_ROLE_KEY="test"
$env:ADMIN_PASSWORD="testpass"
$env:MOCK_EXTERNAL_SERVICES="true"
```

## 2. Instalar dependencias

```powershell
npm install
```

## 3. Validar entorno

```powershell
npm run validate:env
```

## 4. Ejecutar pruebas

```powershell
npm test
npm run test:quote
```

## 5. Levantar el servidor

```powershell
npm start
```

## 6. Probar health

En otra terminal con las mismas variables:

```powershell
npm run test:health
```

O abre:

```text
http://localhost:3000/health
```

## 7. Simular mensaje entrante de WhatsApp

En otra terminal con las mismas variables:

```powershell
npm run simulate:webhook
```

Debe devolver:

```text
HTTP 200
{"ok":true}
```

## 8. Abrir panel admin

Abre:

```text
http://localhost:3000/admin
```

Contrasena para esta prueba:

```text
testpass
```

## 9. Nota importante

Los datos en modo mock no se guardan de forma permanente.

Si reinicias el servidor:

- los leads mock desaparecen
- la conversacion mock se reinicia
