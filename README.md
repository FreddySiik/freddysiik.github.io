# Portafolio React

Portafolio personal de **Jesús Alfredo Navarrete Pérez** (`FreddySiik`), construido con **React + Vite** y listo para publicar en **GitHub Pages**.

- Título visible: **Desarrollador Full Stack · React**.
- Experiencia profesional basada en CV.
- Proyecto público inicial: **Portafolio React**; pendiente remoto, demo, screenshot y más mini-proyectos.
- `base: './'` para que los assets funcionen en GitHub Pages sin retocar rutas.

## Requisitos

- Node.js 20+ (local verificado con Node.js `v24.18.0`; el workflow usa Node `22` en GitHub Actions).
- npm (local verificado con `npm.cmd` `11.18.0`).
- Git.

## Desarrollo local

En PowerShell en Windows, usa `npm.cmd` si `npm` está bloqueado por política de ejecución:

```powershell
npm.cmd install
npm.cmd run dev
```

En otras shells:

```bash
npm install
npm run dev
```

## Build

```powershell
npm.cmd run build
npm.cmd run preview
```

Salida estática en `dist/`.

## Publicar en GitHub Pages

1. Crea en GitHub un repo **vacío** llamado `freddysiik.github.io` con usuario `FreddySiik`.
   - Recomendado para sitio de usuario: URL `https://freddysiik.github.io`.
2. Si el repo local todavía no tiene remoto:

```bash
git branch -M main
git remote add origin https://github.com/FreddySiik/freddysiik.github.io.git
git push -u origin main
```

3. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. El workflow `.github/workflows/deploy.yml` hace `npm ci`, `npm run build`, sube `dist/` y despliega.
5. Revisa **Actions**. La primera publicación puede tardar un minuto o dos.

## Editar contenido

- Perfil y layout: `src/App.jsx`
- Proyectos: `src/data/projects.js`
- Experiencia, educación, certificaciones y skills: `src/data/experience.js`
- Estilos: `src/styles.css`

## Pendientes

- Publicar remoto en GitHub y activar Pages.
- Verificar que el usuario/repo `FreddySiik/freddysiik.github.io` esté disponible.
- Añadir mini-proyectos terminados con repo público + demo + README.
- Revisar accesibilidad, rendimiento y contenido antes de compartir.
