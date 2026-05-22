# FIRST REAL TEST

Sigue estos pasos exactos para la primera prueba real despues del deploy.

## 1. Desplegar en Railway

1. Sube el repo a GitHub.
2. Conectalo en Railway.
3. Pega las variables de [RAILWAY_ENV_VARIABLES.md](C:/Users/julia/OneDrive/Documentos/New%20project/RAILWAY_ENV_VARIABLES.md).
4. Espera a que el deploy termine.

## 2. Probar health

Abre en navegador:

```text
https://TU-APP.up.railway.app/health
```

Debe responder algo como:

```json
{
  "ok": true,
  "status": "healthy"
}
```

## 3. Conectar Meta

1. En Meta usa la URL publica:

```text
https://TU-APP.up.railway.app/webhook
```

2. Usa tu `VERIFY_TOKEN` real.
3. Suscribete a `messages`.

## 4. Enviar Hola

1. Desde un numero permitido o conectado a la prueba, envia:

```text
Hola
```

2. Espera respuesta del bot.

La respuesta esperada es el menu inicial de HST Global Store.

## 5. Validar que el bot respondio

Confirma estas tres cosas:

1. El cliente recibe la respuesta
2. El lead aparece en `/admin`
3. En logs de Railway se ve el ingreso del mensaje

## 6. Si falla

Revisa en Railway:

1. `Deployments`
2. `Logs`

Busca errores sobre:

- `Faltan variables de entorno`
- `Error enviando a WhatsApp`
- `Payload invalido`
- `Firma de Meta invalida`
- errores de Supabase

## 7. Revision rapida si no responde

1. Verifica `/health`
2. Verifica `WHATSAPP_ACCESS_TOKEN`
3. Verifica `WHATSAPP_PHONE_NUMBER_ID`
4. Verifica webhook URL exacta
5. Verifica `VERIFY_TOKEN`
6. Verifica que `messages` este suscrito
7. Verifica `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY`

## 8. Confirmacion final

Si todo salio bien:

- el bot responde `Hola`
- se guarda el lead
- el panel admin carga
- Railway muestra logs normales
