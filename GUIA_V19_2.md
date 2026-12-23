# TSV Business Center · V19.2
Actualización incremental sobre V19.1 (no sustituye el repositorio completo). Diseño publicitario y experiencia de usuario, con calendario real del portal.

## Qué cambia
- La portada, tarjetas de servicios, asesorías y talento incorporan cinco fotografías editoriales ilustrativas nuevas en WebP. No representan personal u oficinas reales de TSV. Se mantienen los textos completos de servicios dentro de desplegables y las rutas existentes.
- La barra principal usa Iniciar sesión y Trabaja con nosotros. Se elimina el bloque de metodología; las preguntas frecuentes permanecen desplegables y accesibles desde el pie.
- Agenda de administración y de clientes: vistas Mes, Semana y Lista con los registros ya autorizados, filtros y archivo. Seleccionar un día muestra detalles. Crear desde el día propone las 09:00 de Colombia (editable). Pulsar una reunión abre su formulario de detalle o edición conforme a los permisos. Los colores identifican estados; una solicitud NO es una confirmación. Exportación, archivado y restauración conservados. El calendario usa el mismo conjunto de registros devuelto por la API existente, con sus límites.
- Pantalla de carga con isotipo oficial y animación de gráfico financiero, respetando la preferencia de movimiento reducido. No añade demoras deliberadas ni porcentajes ficticios.
- Resumen: fichas de próxima reunión con día y mes.

## Cómo instalar
Guardar TSV_V19_2_PARCHE.zip en C:\Users\USUARIO\Desktop\tsv-contadores-web. Abrir PowerShell:

```powershell
cd "$env:USERPROFILE\Desktop\TSV-DEPLOY"
git status -sb
git branch backup/v19-1
Expand-Archive -LiteralPath "$env:USERPROFILE\Desktop\tsv-contadores-web\TSV_V19_2_PARCHE.zip" -DestinationPath "$env:USERPROFILE\Desktop\tsv-contadores-web\TSV_V19_2_PARCHE" -Force
Copy-Item -Path "$env:USERPROFILE\Desktop\tsv-contadores-web\TSV_V19_2_PARCHE\*" -Destination (Get-Location).Path -Recurse -Force
npm version 19.2.0 --no-git-tag-version
npm test
npm run typecheck
npm run build
npm audit
git status --short
```

Si las pruebas pasan, revisar los cambios, sin incluir .env.local ni credenciales:
```powershell
git add GUIA_V19_2.md package.json package-lock.json src/components src/app/acceso/page.tsx src/app/admin/loading.tsx src/app/portal/loading.tsx src/app/trabaja-con-nosotros/page.tsx src/panel/calendar.ts tests/calendar-v19-2.test.ts public/images/tsv-reunion-ejecutiva.webp public/images/tsv-auditoria.webp public/images/tsv-tax.webp public/images/tsv-finanzas.webp public/images/tsv-talento.webp
git commit -m "V19.2 - Experiencia visual y calendario TSV"
git push origin develop/business-center
```

No ejecutar db:setup, migrate-v19 ni demo:seed. Este parche no modifica DB, usuarios, permisos, MFA, autenticación, ni secretos. Conservar configuración de V19.1.

## Validación antes de producción
Revisar el despliegue Preview V19.2 en Vercel. Probar versión móvil y escritorio, carga, visibilidad y contraste. Abrir calendario de administración: Mes, Semana, Lista, Hoy, anterior/siguiente, fecha con reunión y sin reunión, filtros, apertura y edición de cita, creación de una cita de prueba, archivado y restauración, CSV. Probar cliente o vista de usuario: únicamente sus registros, sin edición ni archivado administrativos. Probar formulario de cita pública y candidatura con datos ficticios; no usar información personal real hasta validar su acceso y tratamiento. Verificar informes y envío real de correo.
En Production se requiere APP_ORIGIN con el dominio definitivo (sin ruta), conexión a la base de producción correcta y variables secretas necesarias. La configuración de Preview no equivale a Production. Antes de promover, identificar/archivar los registros DEMO que correspondan, conservar una copia de seguridad y confirmar los datos reales con el responsable.
La compilación y 23 pruebas pasaron en la base recuperada del proyecto. El repositorio de Windows contiene rutas adicionales que se preservan porque no se reemplaza src/app/page.tsx ni el árbol completo. La interacción real en navegador y la configuración del Vercel del cliente deben validarse en Preview.
