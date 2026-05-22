# RAILWAY ENV VARIABLES

Estas son las variables exactas que debes crear en Railway.

```text
PORT=3000
NODE_ENV=production
APP_BASE_URL=https://TU-APP.up.railway.app
VERIFY_TOKEN=tu_verify_token
WHATSAPP_ACCESS_TOKEN=tu_access_token
WHATSAPP_PHONE_NUMBER_ID=tu_phone_number_id
WHATSAPP_BUSINESS_ACCOUNT_ID=tu_business_account_id
WHATSAPP_API_VERSION=v21.0
META_APP_SECRET=tu_app_secret
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key
SUPABASE_DB_SCHEMA=public
ADMIN_PASSWORD=tu_contrasena_admin
BOT_OWNER_PHONE=593XXXXXXXXX
DEFAULT_COUNTRY_CODE=593
HUMAN_HANDOFF_MINUTES=30
OPENAI_API_KEY=
MOCK_EXTERNAL_SERVICES=false
```

Notas rapidas:

- No inventes datos en produccion
- `APP_BASE_URL` debe ser tu dominio publico de Railway
- `MOCK_EXTERNAL_SERVICES` debe quedar en `false`
- `OPENAI_API_KEY` puede quedar vacio si no usaras IA todavia
