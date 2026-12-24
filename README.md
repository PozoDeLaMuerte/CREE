# CREE — Landing page de prueba (GitHub → Hostinger)

Página estática simple (HTML, CSS y JS puro, sin paso de build) para probar la conexión y el despliegue automático entre GitHub y Hostinger.

## Estructura

- `index.html`: página principal (incluye la versión visible `v1.0.0` para validar actualizaciones).
- `styles.css`: estilos responsivos.
- `script.js`: reloj en el navegador, prueba rápida de JavaScript y checklist guardado en `localStorage`.

## Probar el despliegue automático

1. Conecta este repositorio en Hostinger (hPanel → **Avanzado** → **Git**).
2. Selecciona la rama `main` y deja la ruta de instalación según tu dominio (por ejemplo `public_html` o la carpeta del subdominio).
3. Activa el **Auto Deployment** o configura el **Webhook** en GitHub.
4. Para verificar que actualiza solo, cambia `v1.0.0` por `v1.0.1` en `index.html`, haz `git commit` y `git push`.
