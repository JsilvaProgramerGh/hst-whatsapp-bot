# META SETUP GUIDE

Esta guia explica como conectar el proyecto con Meta WhatsApp Cloud API si no tienes mucha experiencia tecnica.

## 1. Entrar a Meta Developers

1. Abre [https://developers.facebook.com/](https://developers.facebook.com/).
2. Inicia sesion con la cuenta de Facebook que usara la empresa.
3. Si es la primera vez, acepta los pasos iniciales de Meta Developers.

## 2. Crear la app

1. Pulsa `My Apps`.
2. Pulsa `Create App`.
3. Elige tipo `Business`.
4. Pon un nombre, por ejemplo:

```text
HST Global Store Bot
```

5. Completa correo y datos basicos.
6. Crea la app.

## 3. Anadir WhatsApp

1. Dentro de la app busca `Add products`.
2. Elige `WhatsApp`.
3. Pulsa `Set up`.

## 4. Obtener el temporary access token

1. En el panel de WhatsApp veras un token temporal.
2. Copialo.
3. Pegalo en tu variable:

```text
WHATSAPP_ACCESS_TOKEN
```

Importante:

- Ese token temporal vence.
- Al principio sirve para pruebas.
- Despues necesitaras generar un token permanente para produccion.

## 5. Obtener el Phone Number ID

1. En la misma pantalla de WhatsApp busca el numero de prueba o numero conectado.
2. Copia el valor `Phone Number ID`.
3. Pegalo en:

```text
WHATSAPP_PHONE_NUMBER_ID
```

## 6. Obtener el WhatsApp Business Account ID

1. En el panel de WhatsApp busca `WhatsApp Business Account ID`.
2. Copialo.
3. Pegalo en:

```text
WHATSAPP_BUSINESS_ACCOUNT_ID
```

## 7. Obtener el App Secret

1. En el menu lateral entra a `App Settings`.
2. Abre `Basic`.
3. Busca `App Secret`.
4. Copialo.
5. Pegalo en:

```text
META_APP_SECRET
```

## 8. Configurar webhook callback URL

Esto se hace despues de desplegar en Railway.

1. Copia la URL publica de Railway.
2. En Meta entra a `WhatsApp > Configuration`.
3. En la parte de `Webhook` pulsa editar.
4. Usa:

```text
Callback URL: https://TU-APP.up.railway.app/webhook
Verify Token: el mismo valor de VERIFY_TOKEN
```

## 9. Configurar verify token

1. En tu proyecto define un texto secreto para:

```text
VERIFY_TOKEN
```

2. Ese mismo texto debes pegar en Meta cuando verificas el webhook.
3. Si ambos no coinciden, Meta no aceptara el webhook.

## 10. Suscribirse a messages

1. En la configuracion del webhook busca la lista de eventos.
2. Marca o suscribe `messages`.
3. Guarda cambios.

## 11. Probar un mensaje

1. Usa el numero de prueba o numero conectado.
2. Envia `Hola`.
3. El bot debe responder con el menu de bienvenida.

## 12. Advertencia importante sobre el token temporal

- El token temporal sirve para pruebas cortas.
- Vence automaticamente.
- Para produccion debes generar un token permanente o un sistema estable de credenciales segun la configuracion de Meta.
- Cuando el token expire, el bot dejara de enviar respuestas aunque el webhook siga funcionando.
