# SUPABASE SETUP GUIDE

Esta guia explica como dejar Supabase listo para el bot.

## 1. Crear proyecto

1. Entra a [https://supabase.com/](https://supabase.com/).
2. Inicia sesion.
3. Pulsa `New Project`.
4. Elige organizacion.
5. Pon nombre al proyecto, por ejemplo:

```text
hst-global-store-bot
```

6. Define una contrasena segura para la base de datos.
7. Espera a que Supabase termine de crear el proyecto.

## 2. Abrir SQL Editor

1. Dentro del proyecto entra al menu izquierdo.
2. Pulsa `SQL Editor`.
3. Pulsa `New query`.

## 3. Ejecutar schema.sql

1. Abre [sql/schema.sql](C:/Users/julia/OneDrive/Documentos/New%20project/sql/schema.sql).
2. Copia todo el contenido.
3. Pegalo en SQL Editor.
4. Ejecuta la consulta.

Esto crea:

- tabla `products`
- tabla `leads`
- tabla `conversation_messages`
- tabla `processed_messages`

## 4. Ejecutar seed_products.sql

1. Abre [sql/seed_products.sql](C:/Users/julia/OneDrive/Documentos/New%20project/sql/seed_products.sql).
2. Copia el contenido.
3. Pegalo en SQL Editor.
4. Ejecuta.

Esto carga productos iniciales para cotizar.

## 5. Ejecutar seed_demo_leads.sql opcional

Si quieres ver leads de ejemplo en el panel:

1. Abre [sql/seed_demo_leads.sql](C:/Users/julia/OneDrive/Documentos/New%20project/sql/seed_demo_leads.sql).
2. Copia el contenido.
3. Pegalo en SQL Editor.
4. Ejecuta.

## 6. Obtener Project URL

1. En Supabase entra a `Project Settings`.
2. Abre `API`.
3. Copia `Project URL`.
4. Pega ese valor en Railway en:

```text
SUPABASE_URL
```

## 7. Obtener service role key

1. En la misma pantalla `API`, busca `service_role key`.
2. Copiala con cuidado.
3. Pegala en Railway en:

```text
SUPABASE_SERVICE_ROLE_KEY
```

Importante:

- Esta clave da acceso elevado.
- No la pongas en frontend.
- No la subas a GitHub.
- Solo debe existir como variable privada en Railway o en tu `.env` local.

## 8. Pegar en Railway env vars

Dentro de Railway agrega:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Y luego despliega de nuevo si Railway te lo pide.

## 9. Probar conexion

Cuando el backend este configurado, puedes probar con:

```powershell
npm run test:supabase
```

Si responde OK, la conexion ya esta funcionando.
