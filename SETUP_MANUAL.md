# SETUP MANUAL HST GLOBAL STORE

Esta guia esta pensada para Julian y para cualquier persona que no quiera pelearse con codigo.

## 1. Preparar el archivo .env

1. Abre la carpeta del proyecto.
2. Duplica el archivo `.env.example`.
3. Cambia el nombre de la copia a `.env`.
4. No borres ninguna linea.
5. Deja listo este archivo para pegar datos reales de Meta y Supabase.

## 2. Crear la app en Meta Developers

1. Entra a [https://developers.facebook.com/](https://developers.facebook.com/).
2. Inicia sesion con la cuenta de Facebook que usara la empresa.
3. Crea una app nueva.
4. Elige tipo `Business`.
5. Agrega el producto `WhatsApp`.
6. Dentro del panel de WhatsApp copia estos datos:
   - `Phone Number ID`
   - `WhatsApp Business Account ID`
   - `Temporary Access Token` o tu token permanente
7. Pega esos tres datos en `.env`.

## 3. Obtener el App Secret de Meta

1. Dentro de la app de Meta entra a `App Settings`.
2. Busca `Basic`.
3. Copia el `App Secret`.
4. Pegalo en `.env` en `META_APP_SECRET`.

## 4. Crear el proyecto en Supabase

1. Entra a [https://supabase.com/](https://supabase.com/).
2. Crea un proyecto nuevo.
3. Espera a que termine de provisionarse.
4. Ve a `Project Settings`.
5. Abre la seccion `API`.
6. Copia:
   - `Project URL`
   - `service_role key`
7. Pega esos valores en `.env`.

## 5. Crear tablas y datos base en Supabase

1. En Supabase abre `SQL Editor`.
2. Ejecuta el contenido de [sql/schema.sql](C:/Users/julia/OneDrive/Documentos/New%20project/sql/schema.sql).
3. Luego ejecuta [sql/seed_products.sql](C:/Users/julia/OneDrive/Documentos/New%20project/sql/seed_products.sql).
4. Si quieres ver leads de ejemplo en el panel, ejecuta [sql/seed_demo_leads.sql](C:/Users/julia/OneDrive/Documentos/New%20project/sql/seed_demo_leads.sql).

## 6. Definir la contrasena del panel admin

1. En el archivo `.env`, busca `ADMIN_PASSWORD`.
2. Escribe una contrasena segura.
3. Esa sera la contrasena que pedira el panel web.

## 7. Probar localmente

1. Abre una terminal en la carpeta del proyecto.
2. Ejecuta:

```powershell
npm install
npm run validate:env
npm start
```

3. Abre estas rutas en tu navegador:
   - [http://localhost:3000/health](http://localhost:3000/health)
   - [http://localhost:3000/admin](http://localhost:3000/admin)

## 8. Configurar el webhook en Meta

1. Deja el backend publicado en una URL HTTPS.
2. En Meta, dentro del producto WhatsApp, abre `Configuration`.
3. Busca la parte de `Webhook`.
4. Ingresa:
   - Callback URL: `https://tu-dominio.com/webhook`
   - Verify Token: el mismo valor que pusiste en `VERIFY_TOKEN`
5. Guarda y verifica.
6. Suscribe el evento `messages`.

## 9. Publicar el proyecto

Puedes usar Railway, Render o un VPS. Necesitaras:

1. Subir el proyecto a GitHub.
2. Conectar el repositorio en Railway o Render.
3. Cargar todas las variables del `.env`.
4. Confirmar que la URL publica abra `/health`.
5. Pegar esa URL publica en el webhook de Meta.

## 10. Pruebas finales

Con el backend arriba:

1. Ejecuta `npm run test:health`
2. Ejecuta `npm run simulate:webhook`
3. Escribe `Hola` desde tu WhatsApp de prueba
4. Confirma que:
   - el bot responde
   - el lead aparece en el panel
   - el panel pide contrasena

## Si algo falla

- Si `/health` no abre, el backend no esta corriendo o falta una variable.
- Si el panel no carga leads, revisa `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` y `ADMIN_PASSWORD`.
- Si Meta no verifica el webhook, revisa `VERIFY_TOKEN` y la URL HTTPS exacta.
