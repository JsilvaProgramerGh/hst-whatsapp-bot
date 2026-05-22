# PRODUCTION CHECKLIST

## Variables y credenciales

- [ ] Existe archivo `.env`
- [ ] `PORT` definido
- [ ] `VERIFY_TOKEN` definido
- [ ] `WHATSAPP_ACCESS_TOKEN` definido
- [ ] `WHATSAPP_PHONE_NUMBER_ID` definido
- [ ] `WHATSAPP_API_VERSION` definido
- [ ] `SUPABASE_URL` definido
- [ ] `SUPABASE_SERVICE_ROLE_KEY` definido
- [ ] `ADMIN_PASSWORD` definido
- [ ] `BOT_OWNER_PHONE` definido

## Base de datos

- [ ] `sql/schema.sql` ejecutado en Supabase
- [ ] `sql/seed_products.sql` ejecutado
- [ ] `sql/seed_demo_leads.sql` ejecutado si quieres datos demo
- [ ] `npm run test:supabase` responde OK

## Backend

- [ ] `npm run validate:env` responde OK
- [ ] `npm test` responde OK
- [ ] `npm start` levanta sin errores
- [ ] `GET /health` responde OK
- [ ] `npm run test:health` responde OK

## WhatsApp Cloud API

- [ ] Webhook configurado en Meta
- [ ] Webhook verificado con `VERIFY_TOKEN`
- [ ] Evento `messages` suscrito
- [ ] `npm run simulate:webhook` responde OK
- [ ] El bot responde a `Hola`
- [ ] Los mensajes duplicados no generan doble respuesta

## Panel admin

- [ ] `/admin` abre correctamente
- [ ] El panel solicita `ADMIN_PASSWORD`
- [ ] La lista de leads carga
- [ ] El detalle de conversacion carga
- [ ] El boton `Atendido` cambia estado

## Flujo comercial

- [ ] El flujo `Distribuir` permite cotizar
- [ ] El flujo `Mi negocio` recomienda producto
- [ ] El calculo de IVA 15% es correcto
- [ ] Los leads se guardan con estado
- [ ] La cotizacion muestra subtotal, IVA y total
- [ ] `Hablar con asesor` activa handoff humano
- [ ] Durante 30 minutos el bot deja de responder
