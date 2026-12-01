# Portafolio React

Portafolio personal de **Jesús Alfredo Navarrete Pérez** (`FreddySiik`), construido con **React + Vite** y listo para publicar en **GitHub Pages**.

- Título visible: **Desarrollador Full Stack · React**.
- No usa etiquetas tipo senior, lead o tech lead.
- No inventa experiencia laboral, repos públicos, demos, LinkedIn, teléfono ni datos privados.
- Experiencia profesional basada en CV; proyectos profesionales sin código público no tienen enlaces.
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
   - Si prefieres otro nombre de repo, usarás `https://freddysiik.github.io/nombre-repo`. Este proyecto usa `base: './'`, pero revisa enlaces absolutos si agregas router.
2. Si el repo local todavía no tiene remoto:

```bash
git branch -M main
git remote add origin https://github.com/FreddySiik/freddysiik.github.io.git
git push -u origin main
```

3. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. El workflow `.github/workflows/deploy.yml` hace `npm ci`, `npm run build`, sube `dist/` y despliega.
5. Revisa **Actions**. La primera publicación puede tardar un minuto o dos.
6. Opcional: en **Settings → Pages → Custom domain**, pon tu dominio propio y sigue las instrucciones DNS. Activa **Enforce HTTPS**. No necesitas dominio propio para empezar.

No necesitas `gh` CLI si creas el repo y empujas con Git con tu propia autenticación de GitHub. No pongas tokens ni contraseñas en archivos ni commits.

## Editar contenido

- Perfil y layout: `src/App.jsx`
- Proyectos: `src/data/projects.js`
- Experiencia, educación, certificaciones y skills: `src/data/experience.js`
- Estilos: `src/styles.css`

## Pendientes honestos

- Publicar remoto en GitHub y activar Pages.
- Verificar que el usuario/repo `FreddySiik/freddysiik.github.io` esté disponible.
- Confirmar LinkedIn `linkedin.com/in/jesusanavarrete` antes de publicar si quieres dejarlo visible.
- No publicar teléfono salvo que decidas incluirlo.
- Añadir mini-proyectos terminados con repo público + demo + README.
- Revisar accesibilidad, rendimiento y contenido antes de compartir.
