Usa este prompt en Codex despues de desplegar el proyecto en Railway y de configurar variables reales:

```text
Ya desplegue el bot de HST Global Store en Railway y ya configure Meta y Supabase reales.

Quiero que valides la conexion real y corrijas cualquier error posible.

Contexto:
- La URL publica de Railway es: [PEGA_AQUI_LA_URL]
- Ya configure las variables reales en Railway
- Ya configure el webhook de Meta
- Ya ejecute sql/schema.sql y sql/seed_products.sql en Supabase

Tareas:
1. Revisa el proyecto actual y la documentacion.
2. Prueba el endpoint /health en la URL publica.
3. Indica exactamente si el webhook GET de verificacion deberia funcionar con mi VERIFY_TOKEN.
4. Guíame para probar el POST del webhook de forma segura.
5. Revisa si el panel admin deberia cargar correctamente en produccion.
6. Si detectas errores de configuracion, codigo o entorno, corrigelos directamente en el workspace.
7. Si hace falta, prepara cambios listos para commit.
8. Dime solo lo que siga siendo estrictamente manual por requerir acceso a mi cuenta Meta o Railway.

No te quedes solo en explicacion. Quiero que ejecutes pruebas, revises respuestas y ajustes el codigo si encuentras fallos.
```
