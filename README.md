# TSV Business Center · V18
Web corporativa TSV V17 + aplicación privada de gestión. Next.js 15 App Router, React 19, TypeScript, Tailwind, Lucide, PostgreSQL, Zod. Los estilos, logotipos, fuentes Outfit y Plus Jakarta Sans y tamaños de la web pública se conservan; únicamente se añade el acceso privado al pie y se cambia el transporte de los formularios para persistirlos en la base.

## 1. Arranque local (Windows / macOS / Linux)
Instala Node.js 22 LTS (mínimo 20.19) y descomprime el ZIP en una carpeta independiente. Abre esa carpeta en el terminal, no dentro de otro proyecto.
```bash
npm ci
```
Copia `.env.example` a `.env.local` (PowerShell: `Copy-Item .env.example .env.local`; Bash: `cp .env.example .env.local`). Edita el archivo en tu editor local.
- `APP_ORIGIN=http://localhost:3000`
- `TSV_LOCAL_DB=./.tsv-local` — almacena los datos en esta carpeta local, no en memoria.
- `TSV_ALLOW_HTTP=true` — solo para desarrollo local.
- `TSV_ADMIN_EMAIL=keynerpenatorres@gmail.com` — primer superadministrador.
- `TSV_ADMIN_PASSWORD` — crea una contraseña temporal única de 15 caracteres o más y no la compartas.
- `TSV_ENCRYPTION_KEY` — genera una clave aleatoria de 32 bytes usando:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Copia el resultado como valor de TSV_ENCRYPTION_KEY. Guarda una copia de la clave en un gestor de secretos: perderla implica perder acceso a los archivos cifrados y los secretos MFA. Nunca la subas a Git.
- `TSV_REQUIRE_MFA=true` para requerir 2FA a administradores; puedes desactivarlo solo en demo aislada.
- Deja `TSV_DEMO=false` para datos reales.
```bash
npm run db:setup
npm run dev
```
Abre http://localhost:3000/acceso. Entra con el correo inicial y la contraseña que tú configuraste; el sistema obliga a cambiarla. Activa 2FA (aplicación TOTP como Microsoft Authenticator o Google Authenticator; puedes introducir manualmente la clave mostrada). Elimina TSV_ADMIN_PASSWORD de .env.local tras terminar el alta. No hay contraseña predeterminada.

## 2. Demostración visual (no utilizar datos reales)
Configura otra carpeta de base distinta, por ejemplo `TSV_LOCAL_DB=./.tsv-demo`; `TSV_DEMO=true`, `TSV_REQUIRE_MFA=false`, una clave de cifrado exclusiva y contraseña temporal de prueba. Puedes sustituir TSV_ADMIN_NAME y TSV_ADMIN_EMAIL por nombres ficticios en esta instalación.
```bash
npm run demo:seed
npm run dev
```
La base de demostración debe estar vacía. Cuenta administrador: la definida en TSV_ADMIN_EMAIL; cuentas de ejemplo empresa@example.com, cliente@example.com, contador@example.com. Comparten únicamente en la demo la contraseña que definiste. No uses las cuentas ficticias en producción. La semilla se bloquea si hay DATABASE_URL o Vercel.

## 3. Mapa completo de rutas
| Ruta | Función |
| --- | --- |
| / | Web pública, diagnóstico, agenda, contacto y asistente |
| /nosotros | Firma |
| /servicios/asesoria-contable-niif | Asesoría contable |
| /servicios/planeacion-tributaria | Planeación tributaria |
| /servicios/auditoria-revisoria-fiscal | Auditoría |
| /servicios/consultoria-financiera-ugpp | Consultoría financiera |
| /acceso | Login |
| /admin | Resumen general |
| /admin/agenda | Solicitar, asignar, confirmar y reprogramar citas |
| /admin/oportunidades | CRM y seguimiento comercial |
| /admin/clientes | Personas naturales |
| /admin/empresas | Entidades y empresas |
| /admin/cotizaciones | Propuestas |
| /admin/proyectos | Servicios en ejecución y avances |
| /admin/tareas | Prioridades y responsables |
| /admin/documentos | Expedientes, solicitudes y archivos privados |
| /admin/solicitudes | Atención al cliente |
| /admin/ingresos | Montos, estados y participación tecnológica en COP |
| /admin/canales | Códigos UTM de campañas y atribución |
| /admin/usuarios | Alta, edición, desactivación, restablecer acceso y permisos |
| /admin/notificaciones | Cola de correo, estado y reintentos |
| /admin/auditoria | Historial de acciones (solo superadmin) |
| /admin/perfil | Contraseña y MFA |
| /portal | Resumen de cliente o empresa |
| /portal/agenda | Reuniones propias y nuevas solicitudes |
| /portal/cotizaciones | Propuestas compartidas, excepto borradores |
| /portal/proyectos | Proyectos propios compartidos |
| /portal/documentos | Carga y descarga de documentos propios |
| /portal/solicitudes | Consultas propias |
| /portal/perfil | Contraseña y MFA |

El menú «Vista de usuario» en la cabecera de administración, reservado al superadmin, simula los permisos de cualquiera de los seis perfiles inferiores. Para cliente y empresa exige una entidad concreta. Es una **vista de solo lectura**, no una sesión del cliente ni acceso sin trazabilidad. Para probar operaciones de cliente/empresa usa cuentas de prueba reales.

### Roles
- Superadmin: acceso total, auditoría, definición de usuarios y excepciones de permisos.
- Admin: operación y CRUD, sin auditoría general ni cambio de privilegios elevados.
- Profesional contable: opera en área Contable, gestiona expedientes y reuniones según permisos.
- Gestor comercial: CRM, clientes, propuestas y seguimiento, sin ingresos.
- Gestor tecnológico: opera en área Digital, sin acceso general a datos financieros.
- Cliente: entidad individual; únicamente registros propios compartidos.
- Empresa: entidad empresarial; únicamente registros propios compartidos.
- Excepciones por módulo/acción: leer, crear, editar, archivar, restaurar; asignadas por superadmin dentro de las reglas fijas de seguridad. Las cuentas externas no pueden elevar sus privilegios por excepciones.
- Archivar y restaurar conserva el historial, desactivar cuentas revoca sesiones; no se destruyen evidencias desde la interfaz. Auditoría y estados de entrega no son editables arbitrariamente.

### Flujo sugerido para operar
1. Consulta del formulario o agenda web entra en CRM/Agenda y genera aviso pendiente para el administrador y, si está configurado, la firma.
2. Asigna el profesional y valida el horario; confirma o reprograma. No pueden solaparse reuniones confirmadas del mismo responsable.
3. Crea la entidad cliente/empresa, vincula oportunidad/reunión y prepara cotización.
4. Si hay contratación, crea proyecto, tareas, documentación y acceso del cliente. Entrega la contraseña temporal de una sola vez por canal seguro y pide cambio de contraseña inmediato.
5. Registra el ingreso y el monto de participación tecnológica acordado; el sistema valida que no supere el total. La cifra se incorpora al resumen cuando se marca Pagado.
6. Revisa canales y campañas: crea un código y copia el enlace rastreable. Ejemplo: `https://tu-dominio/?utm_source=instagram&utm_campaign=consulta-caribe`. Las consultas guardan origen y código. No requiere acceso a Meta para la atribución web.

## 4. Producción en Vercel: secuencia de instalación
**No es una aplicación estática.** Necesita un PostgreSQL gestionado persistente, región apropiada, usuario de aplicación con permisos mínimos, TLS, backups y monitoreo. No subir una carpeta .tsv-local/demo a Vercel. No usar la demo para datos de clientes.

1. Crea un repositorio privado y sube el contenido (ignora .env*, node_modules, .next y las bases locales). La excepción .env.example es una plantilla sin claves.
2. Crea una base PostgreSQL y obtén su conexión con TLS. En tu equipo local usa una .env.local de instalación segura que incluya DATABASE_URL, APP_ORIGIN con el dominio HTTPS exacto (sin barra final), TSV_ENCRYPTION_KEY, TSV_ADMIN_EMAIL, TSV_ADMIN_NAME y TSV_ADMIN_PASSWORD. No definas TSV_LOCAL_DB, TSV_ALLOW_HTTP ni TSV_DEMO. Ejecuta `npm run db:setup`. El script crea el esquema idempotente y **solo** crea el primer administrador en una base sin usuarios. No sobrescribe contraseñas existentes.
3. Importa tu repositorio a Vercel como Next.js, selecciona una versión Node 22 compatible y usa el build npm run build. Selecciona un plan apropiado para uso empresarial.
4. Configura las variables de producción: DATABASE_URL, APP_ORIGIN, TSV_ENCRYPTION_KEY, TSV_ADMIN_EMAIL, TSV_COMPANY_EMAIL y las SMTP indicadas abajo. TSV_REQUIRE_MFA=true. **No** subas TSV_ADMIN_PASSWORD ni valores demo, ni habilites HTTP.
5. Despliega y conecta el dominio institucional. Configura APP_ORIGIN exactamente con el dominio final HTTPS y redirige el alias público secundario hacia ese dominio. Si utilizas un dominio .vercel.app para pruebas, APP_ORIGIN debe coincidir con esa URL durante las mismas. Separa base, secretos y SMTP de staging y producción.
6. Entra en /acceso, cambia la contraseña obligatoria y activa MFA. Comprueba formularios y notificaciones con datos ficticios antes de recibir clientes. Mantén acceso a la consola del proveedor DB y backups cifrados.
7. Si se pierde el único MFA, **solo el operador autorizado con credenciales de DB y en una máquina segura** puede usar `npm run db:recover-admin` después de establecer TSV_CONFIRM_RECOVERY igual al correo de administrador y TSV_ADMIN_PASSWORD temporal de alta entropía. Revoca sesiones, fuerza cambio y reactivación de MFA; queda auditado. Elimina esos valores temporales inmediatamente.

### Envío de correos
Las consultas se guardan aunque SMTP no esté configurado. No dependen de FormSubmit. Para entrega real define SMTP_HOST, SMTP_PORT (587 con STARTTLS o 465 con TLS), SMTP_USER, SMTP_PASSWORD, SMTP_FROM con remitente verificado, TSV_ADMIN_EMAIL (destino principal), TSV_COMPANY_EMAIL (copia institucional para consultas web). Usa un servicio transaccional de correo. El sistema marca Enviado solo tras aceptación SMTP, no prueba de lectura ni garantía de entrega final. No envía adjuntos confidenciales por correo; enlaza al panel. Configura SPF/DKIM/DMARC en el proveedor. En /admin/notificaciones se ven intentos y errores y puedes reintentar los pendientes.

Opcional: configurar un programador externo o Vercel Cron que llame GET /api/jobs/outbox con Authorization: Bearer CRON_SECRET. El secreto nunca va en enlaces públicos. Limita la frecuencia según tu plan. Las reservas están pendientes hasta confirmación humana. No existe todavía sincronización de disponibilidad con Google Calendar/Outlook, videollamadas o recordatorios automáticos.

## 5. Seguridad, almacenamiento y pruebas
- Contraseñas con scrypt y sal aleatoria; sesiones opacas aleatorias con token hash en DB, 8 horas, HTTPOnly, Secure en HTTPS, SameSite Strict. CSRF + Origin en mutations y límites de intentos almacenados en DB.
- MFA TOTP obligatorio para perfiles de gestión en Vercel. Reutilización de código impedida. Cambios de credenciales/privilegios revocan sesiones ajenas. Acceso a datos autorizado en servidor, no únicamente mediante el menú; registros con scope de entidad y área.
- Archivos PDF, CSV y TXT de máximo 2.5 MB: cifrado AES-256-GCM y descarga autorizada. El resto de los campos personales se almacena en DB: requiere cifrado de almacenamiento, TLS, backups y controles del proveedor. No usar archivos confidenciales de producción sin evaluación de seguridad, escaneo antimalware, políticas de retención/privacidad y pruebas de restauración.
- Validación Zod, consultas parametrizadas, transacciones, control de versión contra cambios concurrentes, limitación de tamaño, auditoría de acciones. No se utilizan alert/confirm del navegador en el panel.
- Debes conservar la clave de cifrado de forma independiente de la base; probar recuperación y rotación con un procedimiento específico. No cambiarla sin migrar archivos/secretos.
- Operaciones: `npm run typecheck`, `npm test`, `npm run build`. Pruebas API end-to-end opcionales en `tests/integration.py`; requieren Python + playwright y Chromium, base demo aislada y servidor local. Son destructivas para datos de prueba (crean y archivan registros, desactivan cuenta ficticia).
- Auditoría registra operaciones y cambios, no es un sistema forense inmutable frente a operador de base. La instalación requiere revisión de seguridad independiente, revisión de tratamiento de datos, escáner de dependencias, monitorización de errores y pruebas completas sobre PostgreSQL remoto y el proveedor SMTP antes de abrir acceso a clientes reales.

## 6. API (referencia técnica)
- POST /api/public/inquiry — consulta o cita web validada, consentimiento y deduplicación.
- POST /api/panel/login, /logout; GET /session; POST /password; POST /mfa/start y /mfa/enable.
- GET /api/panel/dashboard, /lookups.
- GET/POST /api/panel/records/{módulo}; PATCH/DELETE/PUT /api/panel/records/{módulo}/{uuid} (actualizar, archivar, restaurar).
- GET/POST /api/panel/organizations/{clientes|empresas}; PATCH/DELETE/PUT con UUID.
- GET/POST /api/panel/users; PATCH /users/{uuid}; POST /users/{uuid}/reset.
- GET/POST /api/panel/files/{documento-uuid}.
- GET /api/panel/audit, /outbox; POST /outbox/{uuid} (reintento).
- GET /api/jobs/outbox (autenticación de cron).
Las mutaciones privadas requieren cookie de sesión, Origin y x-tsv-csrf. GET de vista de rol admite ?view=empresa&org=UUID para superadmin; no admite mutaciones en vista simulada.

## 7. Alcance comercial
Este módulo de ingresos es control de gestión, no software contable, facturación electrónica DIAN, cálculo de impuestos, procesamiento de pagos, contrato societario ni distribución automática de dinero. Los montos y participaciones se registran conforme a acuerdos comerciales que deberán definir los responsables. No se incluyen bots de mensajes de Instagram, pagos, firma digital, integraciones bancarias ni conectores tributarios. Los datos demo no constituyen cifras de TSV.
