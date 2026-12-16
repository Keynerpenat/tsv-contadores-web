# TSV Contadores · V16 (continuidad visual V14)

Esta versión se reconstruyó directamente a partir del ZIP V14, no de V15.
Conserva las dimensiones, tipografía, paleta, iconos, composición, secciones,
navegación de escritorio, menú hamburguesa y logotipo compacto de la V14.

## Cambios solicitados
- Barra superior original con indicador de atención en horario colombiano
  (lunes a viernes, 08:00–18:00; horario habitual, no incluye festivos).
  Se eliminó exclusivamente el reloj COT en vivo.
- Datos públicos según la captura del cliente: +57 300 712 8788,
  tsvcontadorespublicossas2@gmail.com, @tsvcontadorespublicos.
- Cuadro institucional: degradado azul cian/petróleo y base beige, sin
  agrandar el logotipo, los tamaños de texto, las tarjetas ni la cabecera.
- Se conserva el símbolo original de V14, así como la composición del
  nombre y sus dos variantes cromáticas. Incluye los archivos WEBP aprobados
  y el favicon ICO suministrado. Solo el margen interno blanco del isotipo
  se recorta visualmente mediante CSS, sin modificar sus píxeles ni el
  recuadro de 40 px de la cabecera.
- Microtransiciones del menú y del cuadro institucional, foco visible y
  soporte a preferencias de movimiento reducido. En pantallas inferiores
  a 360 px se corrigen desbordamientos de la agenda y tarjetas; entre
  1024 y 1149 px se mantiene el menú hamburguesa.
- Se conserva toda la estructura de V14: portada, página de firma, cuatro
  páginas de servicio, agenda, diagnóstico, preguntas frecuentes, actualidad
  y contacto. Las secciones de inicio permanecen en sus posiciones.
- Se corrige el asistente en pantallas estrechas y se evita superponer otro
  botón flotante en las páginas interiores.
- FormSubmit: validación de respuesta, gestión de errores y copia al correo
  de la firma. Los datos se mantienen ante un error.
- Agenda: calcula fecha según Colombia y pide una franja. No confirma
  disponibilidad real. La cita queda pendiente de confirmación humana.

## Instalar y desplegar
Requisitos: Node.js 20/22 y npm.

```bash
npm ci
npm run dev
npm run typecheck
npm run build
npm run start
```

En Vercel, importar el proyecto Next.js completo. Se conservan las familias
Outfit y Plus Jakarta Sans originales mediante Fontsource local, lo cual
evita descargar fuentes durante el build. Next.js se actualizó dentro de
la rama 14 para conservar compatibilidad.

## Antes de producción
Correo de pruebas/monitoreo: keynerpenatorres@gmail.com.
Copia al correo de la firma: CORREO_EMPRESA en
`src/components/submitInquiry.ts`. Es necesario activar FormSubmit y
comprobar la recepción real (en desarrollo se simulan las respuestas).
La agenda no integra un calendario externo; el asistente emplea
respuestas predefinidas. No se conectaron cuentas externas ni se desplegó
el proyecto. Verificar los horarios y política de tratamiento de datos
con la firma antes de publicar.
