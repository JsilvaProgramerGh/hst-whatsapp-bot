# DEPLOY EN RAILWAY

Esta guia deja el bot listo para publicarse en Railway y luego conectarlo con Meta WhatsApp Cloud API.

## 1. Subir el proyecto a GitHub

1. Crea un repositorio nuevo en GitHub.
2. Desde la carpeta del proyecto abre una terminal.
3. Ejecuta estos comandos:

```powershell
git add .
git commit -m "Prepare HST WhatsApp bot for Railway deploy"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
git push -u origin main
```

Si el repositorio ya existe, solo usa:

```powershell
git add .
git commit -m "Update deploy files"
git push
```

## 2. Crear proyecto en Railway

1. Entra a [https://railway.app/](https://railway.app/).
2. Inicia sesion.
3. Pulsa `New Project`.
4. Elige `Deploy from GitHub repo`.
5. Autoriza GitHub si Railway lo pide.
6. Selecciona el repositorio del bot.

## 3. Confirmar comando de inicio

Este proyecto ya queda configurado con:

- [railway.json](C:/Users/julia/OneDrive/Documentos/New%20project/railway.json)
- [Procfile](C:/Users/julia/OneDrive/Documentos/New%20project/Procfile)

Comando correcto de produccion:

```text
npm start
```

## 4. Pegar variables de entorno en Railway

1. Dentro del proyecto en Railway, entra a `Variables`.
2. Copia el contenido de [ENV_PRODUCTION_TEMPLATE.txt](C:/Users/julia/OneDrive/Documentos/New%20project/ENV_PRODUCTION_TEMPLATE.txt).
3. Pega una por una las variables con sus valores reales.

Variables clave:

- `NODE_ENV=production`
- `PORT`
- `VERIFY_TOKEN`
- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`
- `WHATSAPP_BUSINESS_ACCOUNT_ID`
- `WHATSAPP_API_VERSION`
- `META_APP_SECRET`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_PASSWORD`
- `BOT_OWNER_PHONE`
- `MOCK_EXTERNAL_SERVICES=false`

## 5. Esperar el primer deploy

1. Railway comenzara el build automaticamente.
2. Espera a que el deploy termine.
3. Cuando termine, abre la pestaña `Deployments` y confirma que el servicio este `Success`.

## 6. Obtener la URL publica

1. En Railway entra a `Settings`.
2. Busca la seccion `Networking`.
3. Activa el dominio publico si aun no esta activo.
4. Copia la URL HTTPS publica.

Ejemplo:

```text
https://hst-global-store-bot-production.up.railway.app
```

## 7. Probar el endpoint health

Con la URL publica, abre:

```text
https://TU-APP.up.railway.app/health
```

Debe responder JSON con:

- `ok: true`
- `status: healthy`

Tambien puedes probar desde terminal:

```powershell
$env:APP_BASE_URL="https://TU-APP.up.railway.app"
npm run test:health
```

## 8. Usar la URL publica en Meta webhook

1. En Meta Developers entra a tu app.
2. Abre `WhatsApp > Configuration`.
3. En webhook usa:

- Callback URL: `https://TU-APP.up.railway.app/webhook`
- Verify Token: el mismo valor de `VERIFY_TOKEN`

4. Guarda y verifica.
5. Suscribe el evento `messages`.

## 9. Prueba final

1. Escribe `Hola` al numero configurado en WhatsApp Cloud API.
2. Verifica que el bot responda.
3. Abre el panel:

```text
https://TU-APP.up.railway.app/admin
```

4. Entra con `ADMIN_PASSWORD`.
5. Confirma que el lead aparezca.

## 10. Si algo falla

- Si Railway despliega pero `/health` no abre, revisa variables de entorno.
- Si Meta no verifica el webhook, revisa la URL exacta y `VERIFY_TOKEN`.
- Si el panel abre pero no carga leads, revisa `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY`.
- Si el bot no responde mensajes reales, revisa `WHATSAPP_ACCESS_TOKEN`, `PHONE_NUMBER_ID` y suscripcion a `messages`.
