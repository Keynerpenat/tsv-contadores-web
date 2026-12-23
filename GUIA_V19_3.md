# TSV · V19.3 — refinamiento visual

Parche incremental para instalar exclusivamente sobre V19.2. No es el repositorio completo. No sustituye src/app/page.tsx, el diseño institucional original ni otros archivos ajenos al parche.

## Cambios
- Portada: elimina totalmente la fotografía que V19.2 inyectaba sobre la tarjeta institucional. Recupera el degradado, espaciado, isotipo y proporciones originales.
- Cabecera: recupera la distribución anterior. Mantiene Inicio, La Firma, Servicios, Diagnóstico Fiscal y Contacto, más Iniciar sesión y Agendar cita. Trabaja con nosotros vuelve a la barra superior, al menú móvil y al pie. No vuelve el apartado de metodología; las preguntas frecuentes se mantienen accesibles desde el pie.
- Servicios: recupera las tarjetas institucionales anteriores, con detalles desplegables y una única fotografía junto a la introducción. Conserva todo el alcance y las rutas de asesoría.
- Fotografías reales de referencia, no obtenidas por generación de IA. Están separadas del texto y optimizadas en formato WebP. No representan personal ni oficinas de TSV.
- Sidebar: icono contraer/expandir en la barra superior, con etiqueta accesible y estado, sin superposición con el logo. Modo compacto de 76 px con iconos centrados, separación por grupos, elemento activo visible, desplazamiento y nombres de módulos al pasar el cursor. Conserva la preferencia del menú en el navegador; móvil mantiene su menú desplegable completo.
- No se cambia el calendario Mes/Semana/Lista, las citas, el formulario de acceso, la confirmación de salida, la animación de carga, los informes, el tratamiento de datos, los roles, los permisos, ni instalaciones anteriores.

## Fuentes de las fotografías
Fotografías alojadas localmente, tomadas por fotógrafos identificados en Pexels. Los pies las identifican como fotografías de referencia. Se han recortado y convertido a WebP de 1400 × 934 px. Se aplica la licencia Pexels: https://www.pexels.com/license/.

| Archivo | Fotógrafo y fuente |
|---|---|
| tsv-real-servicios.webp | Kaboompics.com — https://www.pexels.com/photo/close-up-photo-of-accounting-documents-7681088/ |
| tsv-real-talento.webp | Yan Krukau — https://www.pexels.com/photo/coworkers-looking-at-a-laptop-in-a-meeting-7698802/ |
| tsv-real-asesoria.webp | Gustavo Fring — https://www.pexels.com/photo/job-interview-4895430/ |

Las imágenes de V19.1/V19.2 quedan sin referencias en el código actualizado. Se conservan sus archivos para no borrar recursos que correspondan a otras modificaciones locales.

## Instalación en Windows
Guardar el ZIP en C:\Users\USUARIO\Desktop\tsv-contadores-web. Confirmar primero que el repositorio está limpio y está en la rama develop/business-center con V19.2 ya instalada.

```powershell
cd "$env:USERPROFILE\Desktop\TSV-DEPLOY"
git status -sb
git log -1 --oneline
git branch backup/v19-2
Expand-Archive -LiteralPath "$env:USERPROFILE\Desktop\tsv-contadores-web\TSV_V19_3_PARCHE.zip" -DestinationPath "$env:USERPROFILE\Desktop\tsv-contadores-web\TSV_V19_3_PARCHE" -Force
Copy-Item -Path "$env:USERPROFILE\Desktop\tsv-contadores-web\TSV_V19_3_PARCHE\*" -Destination (Get-Location).Path -Recurse -Force
npm version 19.3.0 --no-git-tag-version
npm test
npm run typecheck
npm run build
npm audit
git status --short
```

Si alguna validación falla, detenerse y revisar el error antes de subir. Si pasan todas, revisar y confirmar solamente los archivos del parche:

```powershell
git add GUIA_V19_3.md package.json package-lock.json src/components/Navbar.tsx src/components/TopInfoBar.tsx src/components/public-editorial.css src/components/PracticeAreas.tsx src/components/PublicCareersBanner.tsx src/components/BookingSection.tsx src/app/trabaja-con-nosotros/page.tsx src/components/panel/PanelApp.tsx src/components/panel/panel.css tests/presentation-v19-3.test.ts public/images/tsv-real-servicios.webp public/images/tsv-real-talento.webp public/images/tsv-real-asesoria.webp
git commit -m "V19.3 - Restaurar portada y refinar navegacion"
git push origin develop/business-center
```

No ejecutar db:setup, migrate-v19 ni demo:seed. Este parche no necesita cambios en Neon ni en las variables de Vercel. No incluye .env.local o credenciales.

## Revisión antes de producción
Abrir el último despliegue Preview de la rama. Comprobar la portada original sin fotografía, servicios, agenda, talento público, cabecera en escritorio y móvil. Iniciar sesión, contraer y expandir, navegar entre los módulos y recargar: la preferencia debe mantenerse. Comprobar menú móvil y vista de cliente, calendario y cierre de sesión. Después revisar flujos reales, configuración de dominio y variables Production por separado. 
Se validaron tipos, compilación y pruebas de regresión en una copia recuperada del proyecto; la máquina de pruebas no dispone de un navegador ejecutable. El repositorio de Windows incluye otras rutas que se preservan. Es necesario verificar la apariencia y la interacción real en el Preview antes de promover a Production.
