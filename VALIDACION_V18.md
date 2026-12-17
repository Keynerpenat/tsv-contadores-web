# Validación técnica V18
Se probó el proyecto usando Node, Next.js en modo producción local y PGlite persistente en una base exclusiva de demostración, sin clientes reales ni SMTP. Todas las capturas corresponden al sistema ejecutado con datos ficticios.

## Resultados
- `npm run typecheck`: correcto.
- `npm test`: 9/9 pruebas unitarias aprobadas: matriz de roles y acciones, aislamiento de entidades y visibilidad, validaciones de fecha y reparto, conversión horaria a Colombia, hash de contraseña, cifrado autenticado, TOTP/reutilización.
- `npm run build`: correcto. Rutas públicas y privadas compiladas; también compiló sin .env.local ni credenciales.
- `tests/integration.py`: correcta, navegador Chromium y API real: sesión, Origin y CSRF, permisos, CRUD y archivo/restauración, detección de edición obsoleta, bloqueo de reuniones superpuestas, aislamiento de clientes/empresas, vista de rol de solo lectura, validación/carga/descarga de archivo, cambio obligatorio de contraseña, revocación de sesión, deduplicación del formulario, cola de correo, auditoría y prueba de ancho móvil en 390 px.
- `npm run db:setup`: alta inicial correcta en una base local vacía. Segunda ejecución no reemplaza el usuario ni su contraseña.
- `npm run db:recover-admin`: recuperación administrativa correcta en una base local exclusiva.

## Limitaciones verificadas
No se desplegó en el dominio o cuenta Vercel real; no se configuró el proveedor PostgreSQL/SMTP de producción ni se enviaron correos reales. No se realizó una auditoría de seguridad independiente, prueba de carga, escaneo antimalware, validación de backups reales ni evaluación legal de protección de datos. Se requieren estas verificaciones antes de abrir acceso a información contable real. La plataforma no es un sistema contable o de facturación electrónica y no procesa dinero. El dashboard refleja registros guardados, no saldos bancarios.
