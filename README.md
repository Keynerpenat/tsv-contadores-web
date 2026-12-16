# TSV · Thomas Santoya Contadores Públicos S.A.S.
## Versión 15.0 · Plataforma corporativa

Evolución de la V14, conservando su dirección visual azul petróleo, cian y tonos
neutros, con el logotipo e isotipo TSV aprobados y suministrados por el cliente.

### Instalación
Requisitos: Node.js 20 o 22 y npm.

```bash
npm ci
npm run dev
```

Para verificar producción:

```bash
npm run typecheck
npm run build
npm run start
```

En Vercel, importar el repositorio completo como proyecto Next.js. No se
necesita modificar el directorio raíz ni configurar variables de entorno para
visualizar la plataforma. Los correos requieren activación/verificación de
FormSubmit. Para usar un dominio propio, asociarlo al proyecto en Vercel y
configurar los registros DNS indicados por el proveedor. No tocar los registros
MX del correo existente.

### Arquitectura
- `/`: portada institucional, prácticas, cobertura, diagnóstico, actualidad, CTA.
- `/nosotros`: filosofía y equipo institucional.
- `/servicios`: catálogo y cuatro páginas individuales de práctica.
- `/agenda`: solicitud de fecha y hora preferida (hora de Colombia).
- `/diagnostico`: evaluación orientativa de tres preguntas y formulario precargado.
- `/actualidad`: tres artículos de orientación editorial y páginas de lectura.
- `/contacto`: atención, consulta y canales directos.
- `/conecta`: enlace corporativo para la biografía de Instagram.
- Asistente TSV: respuestas predefinidas y navegación a canales. No requiere
  API de IA. No lee mensajes de Instagram ni sustituye atención profesional.

### Diseño y recursos
- Next.js App Router, TypeScript, Tailwind y Lucide React.
- Outfit y Plus Jakarta Sans, variables y alojadas localmente mediante
  Fontsource; se conserva la estética tipográfica V14.
- `public/brand/logo-tsv.webp`: logo aprobado.
- `public/brand/isotipo-tsv.webp`: símbolo aprobado.
- `src/app/favicon.ico`: icono ICO suministrado.
- Animaciones de entrada, transiciones de interacción, tarjetas y revelado
  progresivo; la preferencia del usuario de movimiento reducido se respeta.
- El cuadro institucional usa el degradado #00A3E0 → #008AC2 → #07375C,
  base inclinada beige y placa blanca para el logo.

### Configuración antes de salir a producción
Se conserva WhatsApp e Instagram de la V14: +57 301 354 6932 y
@tsvcontadorespublicos. Confirmarlos con el cliente, ya que las versiones
anteriores tenían referencias diferentes. El correo mostrado es
tsvcontadorespublicossas2@gmail.com (según el brief).
En `src/components/submitInquiry.ts` el destino de FormSubmit es
keynerpenatorres@gmail.com para monitoreo; `CORREO_EMPRESA` añade la copia
solicitada. El servicio debe activarse con la confirmación de titularidad del
destinatario y comprobarse recepción real antes de publicar. No se envían
correos reales durante las pruebas de desarrollo. Las solicitudes se muestran
como enviadas solo tras una respuesta de aceptación del proveedor.
La agenda permite solicitar una franja; no verifica disponibilidad real, no
sincroniza calendarios externos y no confirma automáticamente citas.
Los datos del asistente y contenidos editoriales son orientativos: revisar
textos, horarios, contactos y aprobar política de tratamiento de datos con TSV.
No exponer información financiera sensible en los formularios.
No se ha publicado ni conectado a cuentas externas.
