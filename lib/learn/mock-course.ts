import type {
  CourseMeta,
  CourseModule,
  ExamConfig,
  LessonContent,
  LessonDetail,
} from "./types";

/**
 * Datos mock del curso CLF-C02 y funciones de acceso de bajo nivel.
 * Las paginas deben usar `courseRepository`; este archivo es la fuente mock.
 *
 * @see docs/MANUAL.md#liblearnmock-coursets
 * @see lib/learn/course-repository.ts
 */

export const CLF_COURSE: CourseMeta = {
  id: "clf-c02",
  slug: "cloud-practitioner",
  title: "AWS Cloud Practitioner",
  subtitle: "Ruta interactiva para preparar la certificación CLF-C02",
  certification: "CLF-C02",
  totalModules: 4,
  estimatedHours: 12,
};

export const CLF_MODULES: CourseModule[] = [
  {
    id: "mod-cloud",
    slug: "conceptos-cloud",
    title: "Conceptos de Cloud",
    description:
      "Fundamentos de cloud computing, modelos de servicio y ventajas del cloud AWS.",
    domain: "Dominio 1",
    examWeight: "~24%",
    accentColor: "#42b4ff",
    status: "available",
    lessons: [
      {
        slug: "que-es-cloud",
        title: "¿Qué es cloud computing?",
        type: "reading",
        durationMin: 8,
        order: 1,
      },
      {
        slug: "modelos-servicio",
        title: "IaaS, PaaS y SaaS",
        type: "flashcards",
        durationMin: 6,
        order: 2,
      },
      {
        slug: "quiz-conceptos",
        title: "Quiz: Conceptos básicos",
        type: "quiz",
        durationMin: 5,
        order: 3,
      },
    ],
  },
  {
    id: "mod-security",
    slug: "seguridad-iam",
    title: "Seguridad e IAM",
    description:
      "Modelo de responsabilidad compartida, IAM, políticas y buenas prácticas.",
    domain: "Dominio 2",
    examWeight: "~30%",
    accentColor: "#ff57ea",
    status: "available",
    lessons: [
      {
        slug: "responsabilidad-compartida",
        title: "Responsabilidad compartida",
        type: "reading",
        durationMin: 10,
        order: 1,
      },
      {
        slug: "lab-iam-basico",
        title: "Lab: Crear usuario IAM",
        type: "lab",
        durationMin: 15,
        order: 2,
      },
      {
        slug: "quiz-seguridad",
        title: "Quiz: Seguridad e IAM",
        type: "quiz",
        durationMin: 8,
        order: 3,
      },
    ],
  },
  {
    id: "mod-services",
    slug: "servicios-aws",
    title: "Servicios AWS",
    description:
      "Compute, storage, networking, databases y servicios globales clave.",
    domain: "Dominio 3",
    examWeight: "~34%",
    accentColor: "#03e582",
    status: "coming_soon",
    lessons: [
      {
        slug: "compute-storage",
        title: "EC2, S3 y Lambda",
        type: "reading",
        durationMin: 12,
        order: 1,
      },
      {
        slug: "flashcards-servicios",
        title: "Flashcards de servicios",
        type: "flashcards",
        durationMin: 10,
        order: 2,
      },
    ],
  },
  {
    id: "mod-billing",
    slug: "facturacion-precios",
    title: "Facturación y precios",
    description:
      "Modelos de precios, AWS Free Tier, Cost Explorer y soporte AWS.",
    domain: "Dominio 4",
    examWeight: "~12%",
    accentColor: "#ff9900",
    status: "coming_soon",
    lessons: [
      {
        slug: "modelos-precio",
        title: "On-Demand, Reserved y Savings Plans",
        type: "reading",
        durationMin: 9,
        order: 1,
      },
      {
        slug: "quiz-billing",
        title: "Quiz: Facturación",
        type: "quiz",
        durationMin: 5,
        order: 2,
      },
    ],
  },
];

const LESSON_CONTENT: Record<string, LessonContent> = {
  "conceptos-cloud/que-es-cloud": {
    type: "reading",
    keyTakeaways: [
      "Cloud computing entrega recursos IT bajo demanda por internet.",
      "Pagas solo por lo que usas (modelo de consumo).",
      "AWS opera en múltiples regiones y zonas de disponibilidad.",
    ],
    blocks: [
      {
        type: "heading",
        content: "Definición de cloud computing",
      },
      {
        type: "paragraph",
        content:
          "Cloud computing es la entrega bajo demanda de recursos de TI — servidores, almacenamiento, bases de datos, redes, software — a través de internet con pago por uso.",
      },
      {
        type: "callout",
        content:
          "Para el examen CLF: memoriza las 6 ventajas del cloud (cambiar costos fijos por variables, economías de escala, dejar de adivinar capacidad, etc.).",
      },
      {
        type: "heading",
        content: "Ventajas clave",
      },
      {
        type: "list",
        content: "",
        items: [
          "Agilidad: lanzar recursos en minutos",
          "Elasticidad: escalar arriba o abajo según demanda",
          "Alcance global: regiones en todo el mundo",
          "Alta disponibilidad y tolerancia a fallos",
        ],
      },
    ],
  },
  "conceptos-cloud/modelos-servicio": {
    type: "flashcards",
    cards: [
      {
        id: "fc-1",
        front: "IaaS",
        back: "Infrastructure as a Service — tú gestionas SO, middleware y apps. Ej: Amazon EC2.",
      },
      {
        id: "fc-2",
        front: "PaaS",
        back: "Platform as a Service — AWS gestiona infra; tú despliegas código. Ej: Elastic Beanstalk.",
      },
      {
        id: "fc-3",
        front: "SaaS",
        back: "Software as a Service — producto completo listo para usar. Ej: Amazon Chime.",
      },
      {
        id: "fc-4",
        front: "Responsabilidad en IaaS",
        back: "El cliente administra más capas (SO, parches, datos) que en PaaS o SaaS.",
      },
    ],
  },
  "conceptos-cloud/quiz-conceptos": {
    type: "quiz",
    passingScore: 70,
    questions: [
      {
        id: "q1",
        question: "¿Cuál es una ventaja principal del cloud computing?",
        options: [
          { id: "a", label: "Capacidad fija contratada por adelantado" },
          { id: "b", label: "Pago variable según consumo real" },
          { id: "c", label: "Infraestructura solo on-premises" },
          { id: "d", label: "Sin necesidad de internet" },
        ],
        correctOptionId: "b",
        explanation:
          "El modelo pay-as-you-go convierte costos de capital en costos operativos variables.",
      },
      {
        id: "q2",
        question: "¿Qué modelo entrega infraestructura virtualizada?",
        options: [
          { id: "a", label: "SaaS" },
          { id: "b", label: "PaaS" },
          { id: "c", label: "IaaS" },
          { id: "d", label: "FaaS únicamente" },
        ],
        correctOptionId: "c",
        explanation: "IaaS provee compute, storage y networking virtualizados (EC2, EBS).",
      },
    ],
  },
  "seguridad-iam/responsabilidad-compartida": {
    type: "reading",
    keyTakeaways: [
      "AWS es responsable de la seguridad DE la nube.",
      "El cliente es responsable de la seguridad EN la nube.",
      "IAM controla quién puede hacer qué en tu cuenta AWS.",
    ],
    blocks: [
      {
        type: "heading",
        content: "Modelo de responsabilidad compartida",
      },
      {
        type: "paragraph",
        content:
          "AWS protege la infraestructura global: hardware, software, networking y facilities. Tú proteges tus datos, configuración de red, cifrado y gestión de identidades.",
      },
      {
        type: "callout",
        content:
          "Truco CLF: 'Security OF the cloud' = AWS. 'Security IN the cloud' = cliente.",
      },
      {
        type: "heading",
        content: "Servicios gestionados vs no gestionados",
      },
      {
        type: "paragraph",
        content:
          "En servicios como S3 o DynamoDB, AWS administra más capas. En EC2, tú gestionas el sistema operativo y parches.",
      },
    ],
  },
  "seguridad-iam/lab-iam-basico": {
    type: "lab",
    prerequisites: [
      "Cuenta AWS (Free Tier)",
      "Acceso a la consola como root o admin",
    ],
    steps: [
      {
        id: "s1",
        title: "Abrir IAM en la consola",
        description:
          "Ve a IAM → Users → Create user. Nombra el usuario `sbg-student-demo`.",
        tip: "Evita usar root para tareas diarias.",
      },
      {
        id: "s2",
        title: "Asignar acceso programático o consola",
        description:
          "Elige 'Provide user access to the AWS Management Console' o access keys según el caso de uso.",
      },
      {
        id: "s3",
        title: "Adjuntar política",
        description:
          "Para práctica, usa ReadOnlyAccess. En producción aplica least privilege.",
        tip: "CLF pregunta mucho sobre least privilege y MFA.",
      },
      {
        id: "s4",
        title: "Verificar y documentar",
        description:
          "Inicia sesión con el nuevo usuario y confirma permisos. Guarda credenciales de forma segura.",
      },
    ],
  },
  "seguridad-iam/quiz-seguridad": {
    type: "quiz",
    passingScore: 70,
    questions: [
      {
        id: "q1",
        question: "¿Quién configura security groups en EC2?",
        options: [
          { id: "a", label: "AWS automáticamente" },
          { id: "b", label: "El cliente" },
          { id: "c", label: "Solo AWS Support" },
          { id: "d", label: "Nadie, no existen" },
        ],
        correctOptionId: "b",
        explanation:
          "Security groups son responsabilidad del cliente (seguridad EN la nube).",
      },
      {
        id: "q2",
        question: "¿Qué servicio gestiona usuarios y permisos?",
        options: [
          { id: "a", label: "CloudTrail" },
          { id: "b", label: "IAM" },
          { id: "c", label: "CloudWatch" },
          { id: "d", label: "Config" },
        ],
        correctOptionId: "b",
        explanation: "IAM = Identity and Access Management.",
      },
      {
        id: "q3",
        question: "¿Qué práctica reduce riesgo de credenciales comprometidas?",
        options: [
          { id: "a", label: "Compartir access keys en Slack" },
          { id: "b", label: "MFA en usuarios IAM" },
          { id: "c", label: "Política AdministratorAccess para todos" },
          { id: "d", label: "Root user para deploys diarios" },
        ],
        correctOptionId: "b",
        explanation: "MFA añade una capa extra de autenticación.",
      },
    ],
  },
};

export const CLF_EXAM: ExamConfig = {
  title: "Simulacro CLF-C02",
  durationMin: 90,
  questionCount: 5,
  passingScore: 72,
  questions: [
    {
      id: "e1",
      domain: "Conceptos",
      question: "¿Qué define mejor la elasticidad en AWS?",
      options: [
        { id: "a", label: "Precio fijo mensual" },
        { id: "b", label: "Ajustar capacidad según demanda" },
        { id: "c", label: "Un solo data center" },
        { id: "d", label: "Sin auto scaling" },
      ],
      correctOptionId: "b",
      explanation: "Elasticidad = escalar recursos dinámicamente.",
    },
    {
      id: "e2",
      domain: "Seguridad",
      question: "¿Cuál es responsabilidad de AWS en el modelo compartido?",
      options: [
        { id: "a", label: "Cifrado de datos del cliente en reposo" },
        { id: "b", label: "Protección física de data centers" },
        { id: "c", label: "Configuración de security groups" },
        { id: "d", label: "Rotación de passwords de apps" },
      ],
      correctOptionId: "b",
      explanation: "Seguridad física de la infra = AWS.",
    },
    {
      id: "e3",
      domain: "Tecnología",
      question: "¿Qué servicio es object storage?",
      options: [
        { id: "a", label: "Amazon EBS" },
        { id: "b", label: "Amazon S3" },
        { id: "c", label: "Amazon EFS" },
        { id: "d", label: "Instance Store" },
      ],
      correctOptionId: "b",
      explanation: "S3 es almacenamiento de objetos.",
    },
    {
      id: "e4",
      domain: "Facturación",
      question: "¿Qué herramienta visualiza costos y uso?",
      options: [
        { id: "a", label: "AWS Cost Explorer" },
        { id: "b", label: "AWS Shield" },
        { id: "c", label: "AWS WAF" },
        { id: "d", label: "Amazon Inspector" },
      ],
      correctOptionId: "a",
      explanation: "Cost Explorer analiza gastos históricos y proyecciones.",
    },
    {
      id: "e5",
      domain: "Tecnología",
      question: "¿Qué servicio ejecuta código sin aprovisionar servidores?",
      options: [
        { id: "a", label: "EC2" },
        { id: "b", label: "Lambda" },
        { id: "c", label: "ECS on EC2" },
        { id: "d", label: "Lightsail" },
      ],
      correctOptionId: "b",
      explanation: "Lambda es compute serverless.",
    },
  ],
};

export function getModule(slug: string): CourseModule | undefined {
  return CLF_MODULES.find((m) => m.slug === slug);
}

export function getLesson(
  moduleSlug: string,
  lessonSlug: string
): LessonDetail | undefined {
  const mod = getModule(moduleSlug);
  if (!mod) return undefined;

  const summary = mod.lessons.find((l) => l.slug === lessonSlug);
  if (!summary) return undefined;

  const content = LESSON_CONTENT[`${moduleSlug}/${lessonSlug}`];
  if (!content) return undefined;

  return {
    ...summary,
    moduleSlug,
    moduleTitle: mod.title,
    content,
  };
}

export function getAdjacentLessons(moduleSlug: string, lessonSlug: string) {
  const mod = getModule(moduleSlug);
  if (!mod) return { prev: null, next: null };

  const idx = mod.lessons.findIndex((l) => l.slug === lessonSlug);
  return {
    prev: idx > 0 ? mod.lessons[idx - 1] : null,
    next: idx < mod.lessons.length - 1 ? mod.lessons[idx + 1] : null,
  };
}

/** Total de lecciones disponibles con contenido mock */
export function getMockProgressTotal(): number {
  return Object.keys(LESSON_CONTENT).length;
}
