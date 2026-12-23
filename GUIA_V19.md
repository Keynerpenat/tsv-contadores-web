# TSV Business Center V19 — actualización sobre V18.1

Esta actualización incremental conserva el login, la estética pública y los módulos de V18.1. No contiene archivos de entorno, credenciales, paquetes de dependencias, base de datos ni datos de prueba. No copiar una carpeta encima de otra versión que no sea V18.1.

## Instalación segura (Windows · PowerShell)

1. Entra en la carpeta que ya está conectada al repositorio, no en System32:
   `cd "$env:USERPROFILE\Desktop\TSV-DEPLOY"`
2. Ejecuta `git status -sb`. Comprueba que estás en develop/business-center y que no tienes cambios pendientes. Si hay cambios pendientes, guarda primero una copia o commit y revisa antes de continuar. 
3. Guarda una referencia de respaldo: `git branch backup/v18-1-antes-v19` (si existe, usa otro nombre). Haz también una copia de seguridad de Neon de acuerdo con su plan y guarda tus variables de entorno de forma privada.
4. Descomprime este ZIP en una carpeta temporal. Copia el contenido de su raíz (src, db, scripts, tests y esta guía) dentro de TSV-DEPLOY, reemplazando los archivos coincidentes. No borres ningún archivo que no aparezca en el ZIP.
5. Conserva package.json, package-lock.json y .env.local existentes. El proyecto validado por Keyner ya usa Next 15.5.31 y Zod 4.6.7; este ZIP no reemplaza sus dependencias o los overrides.
6. Opcional: `npm version 19.0.0 --no-git-tag-version` (actualiza versión del paquete y lock, no modifica dependencias).
7. Ejecuta `npm ci`, `npm test`, `npm run typecheck`, `npm run build` y `npm audit`. Si alguno falla, no avances a producción. 
8. Verifica que .env.local apunta a la misma base Neon de pruebas de Preview y utiliza exactamente la clave de cifrado actual. Ejecuta `node --import tsx scripts/migrate-v19.ts`. Es idempotente, crea dos tablas nuevas y no modifica los usuarios o los datos anteriores. No ejecutes demo:seed.
9. Revisa antes de publicar: `git status --short`, `git add .`, `git diff --cached --name-only`. Nunca debe aparecer .env.local, contraseñas, bases locales, PDFs reales ni hojas de vida.
10. `git commit -m "V19 - Informes financieros y candidaturas TSV"` y `git push origin develop/business-center`. En Vercel comprueba que la rama del deployment es develop/business-center y su estado Ready. Mantén APP_ORIGIN con el dominio estable exacto de Preview, sin barra final. No hagas merge a main hasta completar pruebas de aceptación. 

## Rutas y flujos

- /acceso: mismo login. Cambio de contraseña temporal y políticas de MFA existentes se conservan; V20 podrá incorporar OAuth tras comprar/configurar licencias.
- /admin: dashboard y accesos rápidos.
- /admin/informes: crear cartera, situación financiera o resultados; entidad, corte, inicio del período para resultados, importar plantilla CSV o pegar desde Excel, revisar KPIs, guardar borrador, editar, descargar PDF, aprobar, notificar, archivar/restaurar según permisos. La aprobación habilita visualización en el portal de esa entidad. Para corregir un informe aprobado, archivar el anterior y generar un nuevo borrador.
- /portal/informes: ver y descargar únicamente informes aprobados y no archivados de la organización de la sesión, si tiene permiso.
- /admin/usuarios: permisos por módulo; vista sencilla "Ver" y acciones avanzadas. Superadministrador administra todos los perfiles; administrador solo puede gestionar cuentas inferiores y no puede conceder privilegios efectivos por encima de los propios. No se puede editar el propio rol o privilegios desde este módulo.
- /trabaja-con-nosotros: formulario público con contactos, perfil, consentimiento y CV PDF hasta 2,5 MB. Acceso desde pie de página y menú móvil.
- /admin/candidatos: listar, filtrar, descargar CV, cambiar estado, archivar y restaurar. No disponible para perfiles externos.
- /admin/notificaciones: cola y resultados de envío de correos. Correos nuevos, incluidos los existentes de agenda/solicitudes, usarán encabezado corporativo con logo embebido y texto alternativo.

## Datos: plantillas y validaciones

Los datos se importan en formato CSV con separador punto y coma o TSV (copiar y pegar desde Excel). No se importan directamente archivos .xlsx, documentos de Word, PDF o conexiones directas con programas contables todavía. Hasta 1.000 filas, 240.000 caracteres, moneda COP, máximo 2 decimales, sin separadores de miles. Usa valores positivos para saldos/ingresos/gastos/activos/pasivos; patrimonio admite negativo. Indica explícitamente cero cuando un rubro no aplica.

Cartera: cliente;documento;vencimiento;saldo. Fecha AAAA-MM-DD. Tramos al día, 1–30, 31–60, 61–90, más de 90 días. La fecha de corte determina la mora; no se considera vencido un documento que vence ese mismo día. No acepta documentos duplicados por cliente.
Situación: concepto;valor. Activo corriente/no corriente, pasivo corriente/no corriente, patrimonio. Comprueba activos = pasivos + patrimonio a centavos exactos.
Resultados: concepto;valor. Ingresos, costos, gastos operativos, otros ingresos, otros gastos e impuesto. Indicar inicio y fin del período. Calcula resultado bruto, operativo y neto, y márgenes si los ingresos no son cero.
Los PDF reflejan la identidad TSV y la entidad seleccionada; el nombre del archivo incluye la entidad, tipo, fecha y referencia. Los informes son documentos de gestión; no son estados financieros certificados, dictaminados o firmados. Para el formato definitivo, el contador responsable debe validar cuentas, reclasificaciones, impuestos, comparativos, notas y firmas.

## Correo y seguridad

No hay cambios en el proveedor de autenticación ni de correo. Si SMTP no está configurado, la notificación permanece en cola. El sistema anterior permite reintentar desde Notificaciones; para automatización programada, configurar con autorización una tarea de envío y sus secretos existentes. Si se compra Exchange Online o Gmail empresarial, configurar el proveedor mediante un mecanismo de envío admitido (OAuth/API o relay autorizado) y comprobar entrega, remitente, SPF/DKIM/DMARC y calendario. No asumas que una licencia de correo por sí sola habilita SMTP básico. TSV_HR_EMAIL es opcional; sin ella se usa TSV_ADMIN_EMAIL. La notificación de informes contiene un enlace al portal, sin adjuntar datos o documentos financieros. 
Conservar la clave original mientras existan datos cifrados. No comparta contraseñas, conexiones PostgreSQL ni claves. Planificar rotación de claves con procedimiento de recifrado. 
Esta V19 utiliza el cifrado autenticado previo, control de origen/CSRF, sesiones, RBAC, límites de carga y trazabilidad. Los PDF adjuntos se verifican por tamaño, tipo y firma inicial, no por antivirus; antes de uso público real se requiere validación de la política de tratamiento/retención de CV y análisis de archivos subidos. Los registros archivados no se eliminan permanentemente; acuerda la política de eliminación. El historial de cada módulo muestra hasta 300 registros recientes. No cargar información personal o contable real en Preview antes de que se autoricen entornos, usuarios, backups y protección de datos.

## Pruebas

Incluye tests/v19.test.ts con 5 pruebas adicionales: cálculos, fechas, duplicados, cuadre, PDF, HTML de correo, permisos, datos persistentes, migración idempotente, borrador/editado/aprobado, aislamiento de entidades, concurrencia, candidaturas y validación de origen en API. Las pruebas de integración usan una base PGlite en memoria, no Neon del cliente. El PDF se renderizó localmente para inspección. No se hizo prueba de recepción real de correo ni acceso a tu Vercel. El navegador automatizado de este entorno no estaba operativo, así que la validación visual/responsive completa queda pendiente en el Preview.
