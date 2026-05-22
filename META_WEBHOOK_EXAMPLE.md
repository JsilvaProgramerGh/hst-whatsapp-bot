# META WEBHOOK EXAMPLE

Cuando Railway ya te entregue la URL publica, en Meta debes configurar el webhook asi:

## Ejemplo exacto

```text
Webhook URL:
https://xxxx.up.railway.app/webhook

Verify Token:
mi_verify_token
```

## Donde pegarlo en Meta

1. Entra a [https://developers.facebook.com/](https://developers.facebook.com/).
2. Abre tu app.
3. Ve a `WhatsApp`.
4. Ve a `Configuration`.
5. Busca la seccion `Webhook`.
6. Pulsa `Edit`.
7. Pega:
   - `Callback URL`: `https://xxxx.up.railway.app/webhook`
   - `Verify Token`: `mi_verify_token`
8. Guarda.
9. Completa la verificacion.
10. Suscribete a `messages`.

## Importante

- `mi_verify_token` es solo un ejemplo
- Debe coincidir exactamente con el valor real de `VERIFY_TOKEN` que pongas en Railway
