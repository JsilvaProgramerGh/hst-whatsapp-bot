# GITHUB PUSH GUIDE

Sigue estos pasos exactamente para subir el proyecto a GitHub por primera vez.

## 1. Crear el repositorio en GitHub

1. Entra a [https://github.com/](https://github.com/).
2. Inicia sesion.
3. Pulsa `New repository`.
4. Ponle nombre, por ejemplo:

```text
hst-global-store-whatsapp-bot
```

5. Crea el repositorio vacio.

Importante:

- No subas `.env`
- No subas secretos

## 2. Abrir terminal en la carpeta del proyecto

Debes estar dentro de:

```text
C:\Users\julia\OneDrive\Documentos\New project
```

## 3. Ejecutar comandos

Si quieres hacerlo como bloque, usa:

```powershell
git init
git add .
git commit -m "Initial commit - HST Global Store WhatsApp bot"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
git push -u origin main
```

## 4. Que hace cada comando

`git init`

- inicializa git en la carpeta
- en este proyecto ya existe, asi que si lo corres otra vez no pasa nada grave

`git add .`

- prepara todos los archivos permitidos por `.gitignore`

`git commit -m "Initial commit - HST Global Store WhatsApp bot"`

- crea el primer commit con un mensaje claro

`git branch -M main`

- asegura que la rama principal se llame `main`

`git remote add origin https://github.com/TU-USUARIO/TU-REPO.git`

- conecta tu carpeta local con el repo de GitHub

`git push -u origin main`

- sube el codigo a GitHub

## 5. Si el remote ya existe

Si Git te dice que `origin` ya existe, usa:

```powershell
git remote set-url origin https://github.com/TU-USUARIO/TU-REPO.git
git push -u origin main
```

## 6. Confirmacion rapida

Despues del push:

1. Abre tu repo en GitHub
2. Verifica que aparezcan:
   - `src/`
   - `public/`
   - `sql/`
   - `package.json`
   - `railway.json`
3. Verifica que NO aparezcan:
   - `.env`
   - `node_modules`
   - archivos sensibles
