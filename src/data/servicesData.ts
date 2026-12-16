export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  desc: string;
  problems: string[];
  benefits: string[];
  scope: string[];
  targetClient: string;
  faqs: { q: string; a: string }[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: "asesoria-contable-niif",
    code: "01",
    title: "Asesoría Contable & NIIF",
    shortTitle: "Asesoría contable y NIIF",
    desc: "Estructuración de estados financieros bajo Normas Internacionales, depuración de balances y reporting gerencial mensual para decisiones seguras.",
    problems: [
      "Cierres contables atrasados o información poco confiable para gerencia y bancos.",
      "Inconsistencias en la aplicación de políticas contables bajo NIIF para Pymes.",
      "Dificultad para interpretar márgenes reales, costos y estructura patrimonial.",
    ],
    benefits: [
      "Estados financieros oportunos y comprensibles para la toma de decisiones directivas.",
      "Trazabilidad contable respaldada frente a entidades financieras, socios y entes de control.",
      "Acompañamiento continuo de un equipo especializado en normatividad colombiana.",
    ],
    scope: [
      "Implementación y actualización de políticas contables NIIF",
      "Contabilidad gerencial y cierres mensuales",
      "Depuración de cuentas y conciliaciones bancarias y fiscales",
      "Certificaciones financieras y preparación de reportes ejecutivos",
    ],
    targetClient:
      "Pequeñas y medianas empresas, sociedades comerciales, industriales y de servicios en el Caribe colombiano.",
    faqs: [
      {
        q: "¿Con qué periodicidad entregan los informes contables?",
        a: "Realizamos cierres y entrega de informes gerenciales mensuales, además de acompañar el cierre anual y la preparación de estados financieros de propósito general.",
      },
      {
        q: "¿Pueden depurar contabilidades de períodos anteriores?",
        a: "Sí. Iniciamos con un diagnóstico técnico de saldos para identificar inconsistencias y estructurar un plan ordenado de depuración contable.",
      },
    ],
  },
  {
    slug: "planeacion-tributaria",
    code: "02",
    title: "Planeación Tributaria DIAN",
    shortTitle: "Planeación tributaria",
    desc: "Optimización fiscal dentro del marco legal colombiano, prevención de sanciones, medios magnéticos y atención oportuna ante requerimientos.",
    problems: [
      "Cálculo reactivo de impuestos pocos días antes de los vencimientos DIAN.",
      "Exposición a sanciones por errores en información exógena, IVA o retenciones.",
      "Desconocimiento de alternativas legales de optimización tributaria.",
    ],
    benefits: [
      "Visibilidad anticipada de la carga tributaria nacional y territorial.",
      "Cumplimiento riguroso del calendario tributario para evitar intereses y sanciones.",
      "Respaldo técnico en la atención de requerimientos ordinarios o emplazamientos.",
    ],
    scope: [
      "Declaraciones de Renta Personas Jurídicas y Naturales",
      "Auditoría preventiva de IVA, Retención en la Fuente e ICA",
      "Preparación y validación de Información Exógena nacional y distrital",
      "Planeación tributaria preventiva durante el ejercicio fiscal",
    ],
    targetClient:
      "Empresas, grupos familiares y personas naturales obligadas a declarar que buscan seguridad jurídica y previsibilidad fiscal.",
    faqs: [
      {
        q: "¿En qué momento del año conviene iniciar la planeación tributaria?",
        a: "Lo recomendable es realizar seguimiento trimestral durante todo el año gravable, sin esperar al cierre de diciembre ni a los meses de vencimiento.",
      },
      {
        q: "¿Atienden requerimientos ya notificados por la DIAN?",
        a: "Sí, analizamos el expediente, los soportes contables y proyectamos la respuesta técnica dentro de los términos legales.",
      },
    ],
  },
  {
    slug: "auditoria-revisoria-fiscal",
    code: "03",
    title: "Auditoría & Revisoría Fiscal",
    shortTitle: "Auditoría y revisoría fiscal",
    desc: "Control independiente del patrimonio societario, evaluación de control interno y dictámenes bajo Normas Internacionales de Auditoría (NIA).",
    problems: [
      "Debilidades en los controles internos sobre tesorería, inventarios o facturación.",
      "Obligación legal o estatutaria de contar con Revisor Fiscal independiente.",
      "Necesidad de validar la razonabilidad de las cifras ante juntas directivas o inversionistas.",
    ],
    benefits: [
      "Dictámenes e informes independientes emitidos bajo Normas Internacionales de Auditoría (NIA).",
      "Detección temprana de brechas de control interno y riesgos operativos.",
      "Fortalecimiento del gobierno corporativo y la transparencia societaria.",
    ],
    scope: [
      "Revisoría Fiscal estatutaria y obligatoria",
      "Auditoría externa de estados financieros",
      "Evaluación de sistema de control interno y cumplimiento normativo",
      "Informes ejecutivos periódicos a la Asamblea y Junta Directiva",
    ],
    targetClient:
      "Sociedades comerciales obligadas por ley o estatutos a tener Revisor Fiscal, y organizaciones que requieren auditoría independiente.",
    faqs: [
      {
        q: "¿Cuándo está obligada una empresa a tener Revisor Fiscal en Colombia?",
        a: "Cuando sus activos brutos o ingresos brutos al 31 de diciembre del año anterior superan los topes legales vigentes en salarios mínimos, o por disposición de sus estatutos o leyes especiales.",
      },
      {
        q: "¿La Revisoría Fiscal es independiente de la contabilidad externa?",
        a: "Sí. Por ética profesional y norma legal, la Revisoría Fiscal actúa con total independencia respecto de la administración y de quien lleva la contabilidad.",
      },
    ],
  },
  {
    slug: "consultoria-financiera-ugpp",
    code: "04",
    title: "Consultoría Financiera & UGPP",
    shortTitle: "Consultoría financiera y UGPP",
    desc: "Flujo de caja proyectado, diagnóstico financiero, auditoría de nómina y blindaje integral frente a fiscalizaciones de la UGPP.",
    problems: [
      "Incertidumbre sobre la correcta liquidación de aportes a seguridad social y pagos no salariales.",
      "Falta de proyección de flujo de caja y presupuestos estructurados.",
      "Requerimientos persuasivos o procesos de fiscalización de la UGPP.",
    ],
    benefits: [
      "Revisión preventiva de la estructura salarial y aportes parafiscales según criterios UGPP.",
      "Claridad sobre liquidez, capital de trabajo y rentabilidad por línea de negocio.",
      "Acompañamiento técnico ante procesos de fiscalización laboral y parafiscal.",
    ],
    scope: [
      "Auditoría preventiva de nómina y aportes frente a criterios UGPP",
      "Diagnóstico de salud financiera y análisis de indicadores clave",
      "Proyecciones financieras, presupuestos y flujo de caja",
      "Atención técnica de requerimientos persuasivos y pliegos de cargos UGPP",
    ],
    targetClient:
      "Empresas con equipos de trabajo en crecimiento, sectores intensivos en mano de obra y gerencias que buscan control financiero.",
    faqs: [
      {
        q: "¿Qué revisa una auditoría preventiva UGPP?",
        a: "Analizamos contratos, políticas de bonificaciones, pagos no salariales (regla del 40% de la Ley 1393) y planillas PILA para corregir inconsistencias antes de una fiscalización.",
      },
      {
        q: "¿Cómo se desarrolla una consultoría financiera?",
        a: "Partimos de los estados financieros históricos para construir proyecciones de caja, puntos de equilibrio y escenarios de decisión.",
      },
    ],
  },
];
