# TSV Business Center · Parche V19.1

Aplicar sobre V19 validada. Es una actualización incremental, no sustituye el repositorio completo.

## Cambios
- Control de origen de solicitudes: acepta el APP_ORIGIN explícito y, en Preview de Vercel, los dos dominios exactos que Vercel inyecta en VERCEL_BRANCH_URL y VERCEL_URL. Rechaza dominios ajenos y solicitudes cross-site. Conserva autenticación, permisos, cookies y MFA.
- Enlaces de correo de Preview hacia el alias estable de la rama.
- Trabaja con nosotros: enlace público en barra superior de escritorio, menú móvil y pie de página; sección visual en la web pública y formulario público de candidaturas. Gestión de candidaturas permanece privada.
- Fotografías WebP ilustrativas (no representan al personal real de TSV), conservando diseño y textos principales. El detalle de los servicios se puede desplegar.
- Cuatro pruebas adicionales del control de origen.

## Instalación en Windows PowerShell
Desde TSV-DEPLOY, en develop/business-center, después de guardar una copia de la versión anterior:
```powershell
cd "$env:USERPROFILE\Desktop\TSV-DEPLOY"
git status -sb
git branch backup/v19
Expand-Archive -LiteralPath "$env:USERPROFILE\Desktop\tsv-contadores-web\TSV_V19_1_PARCHE.zip" -DestinationPath "$env:USERPROFILE\Desktop\tsv-contadores-web\TSV_V19_1_PARCHE" -Force
Copy-Item -Path "$env:USERPROFILE\Desktop\tsv-contadores-web\TSV_V19_1_PARCHE\*" -Destination (Get-Location).Path -Recurse -Force
npm version 19.1.0 --no-git-tag-version
npm test
npm run typecheck
npm run build
npm audit
git status --short
```
Si todo pasa, revisar los cambios, no incluir .env.local ni credenciales:
```powershell
git add GUIA_V19_1.md package.json package-lock.json src/panel/server/origins.ts src/panel/server/auth.ts src/panel/server/mail.ts tests/origins-v19-1.test.ts src/components/TopInfoBar.tsx src/components/PracticeAreas.tsx src/components/PublicCareersBanner.tsx src/app/trabaja-con-nosotros/page.tsx public/images/tsv-colaboracion.webp public/images/tsv-analisis-financiero.webp
git commit -m "V19.1 - Acceso Preview y experiencia web publica"
git push origin develop/business-center
```

## Vercel y comprobaciones
En Environment Variables, activar Enable access to System Environment Variables. Mantener APP_ORIGIN para Preview en el alias estable de la rama (sin ruta ni barra final). No cambiar valores de DATABASE_URL, TSV_ENCRYPTION_KEY ni otras credenciales. Configurar APP_ORIGIN de Production por separado cuando se publique esa versión. El push crea un deployment nuevo; si se cambian variables después, redeploy de V19.1.
Abrir el deployment Ready desde Domains (alias de rama); probar /acceso, inicio y cierre de sesión, /trabaja-con-nosotros y permisos de candidaturas con documentación de prueba. Verificar también el dominio único del deployment.
No requiere migración ni inicialización de base de datos. No modifica usuarios ni registros.
Pruebas realizadas en la base recuperada del proyecto: 18/18, TypeScript y compilación correctos. La validación en el entorno de Vercel y el envío real de correo siguen pendientes; comprobar el proyecto completo en el equipo antes de subir. No guardar datos personales reales hasta validar acceso, permisos y privacidad.
