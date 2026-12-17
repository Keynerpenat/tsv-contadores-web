# TSV Business Center · V18.1 — parche de presentación

Este parche contiene únicamente archivos de interfaz, navegación, el resumen del panel y el script de datos de demostración. No reemplaza package.json, package-lock.json, model.ts, records.ts, las rutas públicas preexistentes, la configuración, las credenciales ni las tablas.

## 1. Aplicación sobre el proyecto que ya funciona

Conserva la rama `develop/business-center` en la carpeta TSV-DEPLOY. Descarga el archivo TSV_V18_1_PARCHE.zip y descomprímelo directamente dentro de esa carpeta (no en una subcarpeta). Acepta reemplazar los archivos del parche. Si lo descargaste en Descargas, abre PowerShell y ejecuta:

```powershell
cd "$env:USERPROFILE\Desktop\TSV-DEPLOY"
git status -sb
Expand-Archive -LiteralPath "$env:USERPROFILE\Downloads\TSV_V18_1_PARCHE.zip" -DestinationPath (Get-Location).Path -Force
npm run typecheck
npm test
npm run build
npm audit
```

Si el ZIP está en otra ubicación, ajusta únicamente la ruta de descarga. No uses `npm audit fix --force` ni sustituyas tu lockfile. En caso de error detente antes de subir.

## 2. Acceso y protección

La pantalla Mi perfil de la V18 original no es una instalación incompleta: bloquea permisos hasta cambiar la contraseña temporal y activar MFA para los perfiles de administración en Vercel. La V18.1 explica los pasos, muestra el menú bloqueado durante la activación y navega al panel al finalizar. Usa una nueva contraseña única de mínimo 15 caracteres. Abre tu aplicación de autenticación, introduce la clave manual de forma privada y verifica el código de seis dígitos. No compartas la clave MFA ni las contraseñas.

Conserva APP_ORIGIN con el **dominio estable de la rama Preview** (el dominio de Vercel que incluye `-git-`), sin barra final ni /acceso. Entra por ese mismo dominio. No se desactiva la protección de origen, los permisos del servidor ni MFA.

## 3. Datos ficticios (opcional, recomendado para la presentación)

Solo ejecuta esto si la base Neon contenida en tu .env.local es la misma **base exclusiva de Preview para demostración** que acabas de inicializar. Nunca en producción ni en una base compartida con clientes. Verifica en Vercel/Neon que el entorno y la conexión son de Preview. El origen por sí solo no prueba que una base sea de Preview. No necesitamos conocer tu URL de conexión ni las claves.

El script requiere que exista únicamente el superadministrador activo con el correo TSV_ADMIN_EMAIL y que no existan entidades, registros ni la cola de correos. No cambia la contraseña, no elimina nada, no recrea la base ni envía correos. Las cuentas ficticias se crean inactivas con credencial aleatoria no revelada; usa la función Vista de usuario en vez de iniciar sesión con ellas. La carga es transaccional y si ya fue ejecutada no duplica datos.

Usa el dominio estable que aparece en Vercel → Deployments → rama develop/business-center → Domains. El comando usa una variable temporal para el script, no cambia tu configuración Vercel. Si el dominio mostrado en tu proyecto difiere, copia el correcto.

```powershell
cd "$env:USERPROFILE\Desktop\TSV-DEPLOY"
$env:TSV_CONFIRM_PRESENTATION = "TSV_PREVIEW_ONLY"
$env:TSV_ADMIN_EMAIL = "keynerpenatorres@gmail.com"
$env:APP_ORIGIN = "https://tsv-contadores-web-git-develop-bus-011740-keynerpenats-projects.vercel.app"
node --import tsx scripts/presentation.ts
Remove-Item Env:\TSV_CONFIRM_PRESENTATION
Remove-Item Env:\TSV_ADMIN_EMAIL
Remove-Item Env:\APP_ORIGIN
```

Si aparecen registros previos o un usuario distinto, el script se detiene. No borres información existente para forzar la carga. Si tu base de Preview no es independiente, crea una de demostración separada antes de ejecutar el script. Deja SMTP sin configurar durante la presentación para no enviar mensajes a terceros. La base contendrá: 4 entidades, 5 usuarios ficticios inactivos, agenda, oportunidades, cotizaciones, proyectos, tareas, documentos (uno descargable), solicitudes, ingresos y campañas. Auditoría mostrará el evento de carga de datos. Notificaciones debe estar vacía hasta crear solicitudes; no se falsifican entregas.

## 4. Publicación de la revisión

En la misma rama y carpeta:

```powershell
git add src/components/Navbar.tsx src/components/panel src/app/admin/loading.tsx src/app/portal/loading.tsx src/panel/server/dashboard.ts scripts/presentation.ts GUIA_V18_1.md QA_V18_1.md
git diff --cached --name-only
git commit -m "V18.1 - Activacion, experiencia y datos de presentacion"
git push origin develop/business-center
```

No agregues .env.local ni credenciales. Espera al despliegue Ready de esa rama y accede al mismo dominio estable de Preview. No es necesario reinstalar Neon ni ejecutar db:setup nuevamente. No hagas merge a main aún.

## 5. Rutas para la presentación

- / — página pública; botón Acceso privado.
- /acceso — inicio de sesión.
- /admin — resumen general.
- /admin/agenda — solicitudes y reuniones.
- /admin/oportunidades — gestión comercial.
- /admin/clientes y /admin/empresas — entidades.
- /admin/cotizaciones — propuestas.
- /admin/proyectos y /admin/tareas — operación de la firma.
- /admin/documentos — solicitudes y archivos.
- /admin/solicitudes — atención.
- /admin/ingresos — control de ingresos y participación tecnológica.
- /admin/canales — campañas.
- /admin/usuarios — cuentas, roles y permisos.
- /admin/notificaciones — cola SMTP (sin SMTP no hay entrega).
- /admin/auditoria — trazabilidad.
- /admin/perfil — cambio de contraseña y MFA.
- /portal — espacio privado para cliente o empresa real, con su rol y entidad vinculada.
- /admin → Vista de usuario — permite al superadministrador simular cliente/empresa/personal interno en solo lectura, manteniendo su sesión.

Los montos de presentación no son contabilidad real. El sistema requiere completar pruebas de integración con Neon, correo real, recuperación, backup y revisión de seguridad antes de operar datos confidenciales. El ZIP no incluye cambios a secretos o dependencias.
