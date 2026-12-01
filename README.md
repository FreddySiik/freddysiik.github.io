# Portafolio React

Portafolio personal de **Jesús Alfredo Navarrete Pérez** (`FreddySiik`).
**Desarrollador Full Stack · React.**

Construido con React + Vite. Configurado para GitHub Pages.

## Stack

- React, Redux, JavaScript, HTML, CSS, Vite
- .NET/C#, Java, SQL, PL/SQL, REST APIs
- Git/GitHub, GitHub Pages, Scrum, Agile

## Requisitos

- Node.js 20+. Local: Node.js `v24.18.0`.
- npm. Local: `11.18.0`.
- Git.

En Windows PowerShell, usa `npm.cmd`.

## Desarrollo local

```powershell
npm.cmd install
npm.cmd run dev
```

## Build

```powershell
npm.cmd run build
npm.cmd run preview
```

Salida estática en `dist/`.

## GitHub Pages

Repo: `https://github.com/FreddySiik/freddysiik.github.io`
Sitio: `https://freddysiik.github.io`

```powershell
git branch -M main
git remote add origin https://github.com/FreddySiik/freddysiik.github.io.git
git push -u origin main
```

GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Workflow: `.github/workflows/deploy.yml`.

- `npm ci`
- `npm run build`
- `dist/`
- `actions/upload-pages-artifact`
- `actions/deploy-pages`

## Editar contenido

- Perfil y layout: `src/App.jsx`
- Proyectos: `src/data/projects.js`
- Experiencia, educación, idiomas y skills: `src/data/experience.js`
- Estilos: `src/styles.css`
- Logo: `src/assets/logo-freddysiik.png`
- Página: `index.html`

## Pendientes

- Activar GitHub Pages con GitHub Actions y verificar `https://freddysiik.github.io`.
- Confirmar LinkedIn `linkedin.com/in/jesusanavarrete`.
- No publicar teléfono.
- Agregar proyectos con repo público, demo y README.
- Revisar accesibilidad, rendimiento y contenido.
- Comprimir `src/assets/logo-freddysiik.png`.
