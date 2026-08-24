/**
 * DIARIO DE METODOLOGÍAS ÁGILES DE DESARROLLO DE SOFTWARE
 * Registro Académico Oficial • 15 Semanas (Mayo — Agosto 2026)
 * Estudiante: Sebastián Rodríguez Mesén (Cédula: 119050023)
 * Profesor: Jonathan Vindas Benavides
 */

const ACADEMIC_WEEKS = [
  {
    week: 1,
    date: "18 de mayo de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Virtual",
    category: "fundamentos",
    title: "Fundamentos de Ingeniería de Software, Ética y Deuda Técnica",
    summary: "Inicio de lecciones del curso. El profesor presentó el programa académico, las dinámicas de evaluación y el calendario. Analizamos la evolución histórica desde la Crisis del Software de 1968, el código ético profesional (ACM/IEEE) y estudiamos a fondo los 4 cuadrantes de la Deuda Técnica de Martin Fowler.",
    activities: [
      "Revisé el programa del curso, cronograma y las pautas para los proyectos cuatrimestrales.",
      "Analicé y resolví el Caso Práctico 1, identificando los tipos de deuda técnica presentes en el escenario propuesto."
    ],
    solutions: "Clasifiqué los problemas del caso según los cuadrantes de Martin Fowler (Prudente vs Imprudente / Deliberada vs Inadvertida), estableciendo cómo y cuándo debe pagarse la deuda técnica para no comprometer la mantenibilidad del sistema.",
    theory: [
      "Ingeniería de Software: Enfoque sistemático, disciplinado y cuantificable para construir y mantener software robusto.",
      "Crisis del Software (1968): Punto de inflexión donde el avance del hardware superó la capacidad de construir software confiable sin estándares.",
      "Código de Ética: Obligación profesional de anteponer la seguridad pública y el beneficio de los usuarios sobre la prisa técnica."
    ],
    snippet: `// Clasificación de Cuadrantes de Deuda Técnica (Martin Fowler)
1. Prudente y Deliberada:   "Debemos salir rápido a producción; refactorizaremos en la siguiente iteración".
2. Imprudente y Deliberada:  "No hay tiempo para diseño ni pruebas; entreguemos como esté".
3. Prudente e Inadvertida:   "Tras implementar la solución, aprendimos cuál era la arquitectura correcta".
4. Imprudente e Inadvertida: "¿Qué es un patrón de diseño o una prueba automatizada?".`,
    evidences: [
      {
        src: "img/evidencias/evidencia_s1_01.png",
        caption: "Resolución del Caso 1: Clasificación de Cuadrantes de Deuda Técnica (Martin Fowler)"
      }
    ],
    reflection: "Al estudiar los cuadrantes de la deuda técnica, comprendí que no toda deuda es un error, sino una decisión estratégica cuando es 'Prudente y Deliberada'. Aprendí que mi responsabilidad como futuro ingeniero es documentar y planificar cuándo se saldará dicha deuda para no degradar el sistema a largo plazo.",
    tags: ["Ingeniería de Software", "Deuda Técnica", "Ética ACM/IEEE", "Caso 1"]
  },
  {
    week: 2,
    date: "25 de mayo de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Virtual",
    category: "fundamentos",
    title: "Gestión de Proyectos de Software & Ingeniería de Requerimientos",
    summary: "Revisamos y entregamos el Caso 1. El profesor explicó las áreas de conocimiento de la gestión de proyectos según el estándar PMI y profundizamos en la distinción formal entre Requerimientos Funcionales (RF) y Requerimientos No Funcionales (RNF: ISO 25010).",
    activities: [
      "Participé en la exposición sobre gestión de proyectos y estimación basada en experiencia.",
      "Entregué y revisé la retroalimentación del Caso 1.",
      "Desarrollé en equipo el Caso 2 sobre la plataforma académica UTN Virtual Plus."
    ],
    solutions: "Elaboré junto a mis compañeros la matriz de requerimientos del sistema UTN Virtual Plus, separando las funcionalidades operativas del sistema de las restricciones de rendimiento, seguridad y disponibilidad.",
    theory: [
      "Gestión de Proyectos: Planificar, organizar y controlar recursos para cumplir plazos, costos y calidad requerida.",
      "Requerimientos Funcionales (El 'Qué'): Acciones que el sistema debe ejecutar (ej. matricular materias, emitir comprobantes).",
      "Requerimientos No Funcionales (El 'Cómo'): Restricciones de calidad global (ej. tiempo de respuesta < 2s, cifrado AES-256, disponibilidad 99.9%)."
    ],
    snippet: `// Especificación de Requerimientos (Caso UTN Virtual Plus)
[RF-01] El sistema permitirá la matrícula en línea de asignaturas cuatrimestrales.
[RF-02] Generación automática de comprobantes de pago en formato PDF.
[RNF-01] Tiempo de respuesta de consultas concurrentes menor a 1.8 segundos.
[RNF-02] Cifrado de datos sensibles en tránsito y reposo mediante TLS 1.3 / AES-256.`,
    evidences: [
      {
        src: "img/evidencias/evidencia_s2_01.png",
        caption: "Resolución del Caso 2: Clasificación y Análisis de Requerimientos Funcionales y No Funcionales (UTN Virtual Plus)"
      }
    ],
    reflection: "En esta lección aprendí la importancia de formular los requerimientos no funcionales con métricas cuantitativas y testeables. Descubrí que no basta con decir que 'el sistema sea rápido', sino definir parámetros concretos como tiempos de respuesta menores a 2 segundos y cifrado robusto.",
    tags: ["Gestión Proyectos", "PMI", "Req. Funcionales", "Req. No Funcionales", "Caso 2"]
  },
  {
    week: 3,
    date: "1 de junio de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Presencial",
    category: "fundamentos",
    title: "Ciclo de Vida del Software (SDLC) & Modelos Predictivos vs Ágiles",
    summary: "Analizamos las fases del SDLC (Análisis, Diseño, Implementación, Despliegue y Mantenimiento). Contrastamos los modelos predictivos secuenciales (Cascada, Modelo V, Espiral) frente a los marcos ágiles iterativos. Aplicamos el método MoSCoW y realicé el Quiz #1.",
    activities: [
      "Resolví de forma individual el Caso 3 y posteriormente debatí las respuestas con mis compañeros.",
      "Realicé de manera presencial la Evaluación Corta (Quiz #1)."
    ],
    solutions: "Clasifiqué las funcionalidades del caso aplicando la técnica MoSCoW para definir con claridad qué módulos debían formar parte del Producto Mínimo Viable (MVP) y cuáles podían postergarse.",
    theory: [
      "SDLC: Fases estructuradas para controlar la evolución y calidad en la creación de software.",
      "Modelos Predictivos: Planificación lineal y exhaustiva inicial; baja tolerancia a cambios imprevistos.",
      "Método MoSCoW: Must have (Imprescindible), Should have (Importante), Could have (Deseable), Won't have (Descartado temporalmente)."
    ],
    snippet: `// Matriz MoSCoW de Alcance
- MUST:   Autenticación de usuarios y registro de matrícula básico.
- SHOULD: Notificaciones por correo y reportes de notas en PDF.
- COULD:  Personalización de tema visual e historial descargable en Excel.
- WON'T:  Módulo de chat en tiempo real (Pospuesto para siguientes versiones).`,
    evidences: [
      {
        src: "img/evidencias/evidencia_s3_01.png",
        caption: "Resolución del Caso 3: Matriz de Priorización de Funcionalidades con el Método MoSCoW"
      }
    ],
    reflection: "Al trabajar con el método MoSCoW, me di cuenta de lo fundamental que es acordar con el cliente qué funciones integran el MVP. Aprendí a priorizar lo crítico ('Must') para evitar el crecimiento descontrolado del alcance y entregar valor tangible desde la primera versión.",
    tags: ["SDLC", "Modelos Predictivos", "Cascada", "Modelo en V", "MoSCoW", "Quiz 1"]
  },
  {
    week: 4,
    date: "8 de junio de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Virtual",
    category: "fundamentos",
    title: "Gestión de Requerimientos, Stakeholders & Tableros Kanban",
    summary: "Estudiamos el proceso formal de elicitación y control de cambios. Analizamos la gestión de Stakeholders, técnicas de estimación (Analogía, Delphi, PERT) y utilizamos la herramienta KanbanFlow configurando límites de Trabajo en Progreso (WIP) y Definition of Done.",
    activities: [
      "Recibí la explicación del profesor sobre técnicas de elicitación y estimación cuantitativa de tareas.",
      "Trabajé colaborativamente con mi equipo en KanbanFlow durante el desarrollo del Caso 4."
    ],
    solutions: "Organicé y distribuí las tareas en columnas de flujo en KanbanFlow con mi grupo, aplicando límites WIP para evitar cuellos de botella y definiendo criterios de tarea terminada.",
    theory: [
      "Stakeholders: Partes interesadas directas e indirectas que definen y validan el éxito del proyecto.",
      "Estimación PERT: Promedio ponderado que considera escenarios Optimista (O), Más Probable (M) y Pesimista (P): E = (O + 4M + P) / 6.",
      "Definition of Done (DoD): Acuerdo formal que establece que una tarea cumple todas las condiciones de calidad requeridas."
    ],
    snippet: `// Fórmula de Estimación PERT
Tiempo Estimado = (Optimista + 4 * MasProbable + Pesimista) / 6;
Varianza = Math.pow((Pesimista - Optimista) / 6, 2);`,
    reflection: "La práctica con tableros Kanban y límites de trabajo en progreso (WIP) me demostró que para avanzar más rápido hay que enfocarse en terminar tareas antes de iniciar nuevas. Esta dinámica mejoró mucho la comunicación y visibilidad en mi equipo.",
    tags: ["Stakeholders", "Estimación PERT", "KanbanFlow", "WIP Limits", "DoD", "Caso 4"]
  },
  {
    week: 5,
    date: "15 de junio de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Presencial",
    category: "scrum",
    title: "Marco de Trabajo SCRUM: Pilares, Roles, Eventos y Artefactos",
    summary: "Estudiamos a fondo la Guía Oficial de Scrum: los 3 Pilares Empíricos (Transparencia, Inspección, Adaptación), los 5 Valores, roles (PO, SM, Developers), los 5 Eventos con sus timeboxes y los 3 Artefactos con sus compromisos formales. Realizamos taller de Historias de Usuario y el Quiz #2.",
    activities: [
      "Atendí la presentación detallada sobre la mecánica de Scrum y la autogestión de equipos.",
      "Participé en la actividad grupal en la plataforma web de práctica, redactando 5 Historias de Usuario bajo el estándar INVEST.",
      "Completé de forma presencial el Quiz #2."
    ],
    solutions: "Redacté y estimé junto a mi grupo 5 historias de usuario con criterios de aceptación explícitos, vinculándolas al Product Goal y Sprint Goal.",
    theory: [
      "Pilares del Empirismo: Transparencia (visibilidad total), Inspección (revisión continua) y Adaptación (ajuste rápido).",
      "Artefactos y Compromisos: Product Backlog -> Product Goal; Sprint Backlog -> Sprint Goal; Incremento -> Definition of Done.",
      "Roles: Product Owner (maximiza el valor), Scrum Master (guía en autogestión y remueve impedimentos), Developers (construyen incrementos con calidad DoD)."
    ],
    snippet: `// Estructura de Historia de Usuario (INVEST)
Como: [Rol de usuario]
Quiero: [Acción o funcionalidad requerida]
Para:   [Beneficio o valor esperado]

Criterios de Aceptación:
- Dado que [Contexto inicial]
- Cuando [Acción realizada]
- Entonces [Resultado esperado verificable]`,
    evidences: [
      {
        src: "img/evidencias/evidencia_s5_01.png",
        caption: "Práctica SCRUM: Repositorio veterinaria-scrum (Grupo 3) y especificación de Historias de Usuario con roles y prioridades"
      }
    ],
    reflection: "Al profundizar en Scrum, comprendí que los tres pilares del empirismo (Transparencia, Inspección y Adaptación) requieren una cultura de honestidad técnica. Entendí con claridad el rol del Product Owner al priorizar el valor y el del Scrum Master al remover nuestros bloqueos diarios.",
    tags: ["SCRUM", "Pilares Empíricos", "Product Owner", "Scrum Master", "Product Goal", "Quiz 2"]
  },
  {
    week: 6,
    date: "22 de junio de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Virtual",
    category: "scrum",
    title: "Simulación de Sprints de SCRUM & Backlog Refinement",
    summary: "Continuamos con la práctica en el simulador de Scrum. Rotamos y asumimos roles dentro del equipo, refinamos las historias de usuario estimándolas en Story Points y ejecutamos la simulación del primer Sprint para medir la velocidad de entrega.",
    activities: [
      "Asumí y definí mi rol operativo dentro del Scrum Team para el proyecto.",
      "Completé junto a mis compañeros la estimación relativa de las historias de usuario pendientes.",
      "Ejecuté la simulación del Sprint 1 y las reuniones Daily Scrum de sincronización."
    ],
    solutions: "Planifiqué y prioricé el Sprint Backlog respetando la capacidad del equipo y manteniendo el foco en el Sprint Goal acordado.",
    theory: [
      "Story Points: Medida relativa de esfuerzo basada en complejidad, incertidumbre y volumen de trabajo.",
      "Sprint Goal: Compromiso único que orienta a los Developers durante todo el Sprint."
    ],
    snippet: `// Plan del Sprint 1
Sprint Goal: "Permitir el acceso seguro y la gestión del perfil estudiantil"
- [HU-01] Login y autenticación (3 SP) -> Completada
- [HU-02] Recuperación de contraseña (2 SP) -> Completada
- [HU-03] Visualización de cursos matriculados (5 SP) -> En revisión`,
    reflection: "Durante la simulación del primer Sprint, experimenté los retos de estimar en puntos de historia (Story Points). Me ayudó a entender que la estimación relativa en equipo es más precisa que intentar predecir horas exactas de forma aislada.",
    tags: ["SCRUM Práctico", "Sprint Planning", "Story Points", "Sprint Goal", "Simulación"]
  },
  {
    week: 7,
    date: "29 de junio de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Presencial",
    category: "scrum",
    title: "Sprints Cortos, Gestión en Kanban & Evaluación Quiz #3",
    summary: "Ejecutamos micro-sprints para acelerar la resolución de historias pendientes e integrar nuevas funcionalidades mediante un tablero Kanban. Gestionamos bloqueos técnicos y realizamos la evaluación presencial del Quiz #3.",
    activities: [
      "Participé en la ejecución de micro-sprints para acortar el ciclo de retroalimentación.",
      "Identifiqué y resolví impedimentos técnicos en las sesiones de sincronización diaria.",
      "Realicé de forma presencial el Quiz #3."
    ],
    solutions: "Distribuí tareas con mis compañeros mediante el tablero Kanban, asegurando que cada incremento cumpliera la Definition of Done antes del cierre de clase.",
    theory: [
      "Sprints Cortos: Iteraciones breves ideales para validar hipótesis rápidas en entornos volátiles.",
      "Gestión de Impedimentos: Remoción temprana de cualquier bloqueo que impida al equipo alcanzar su objetivo."
    ],
    snippet: `// Registro de Sincronización Diaria
1. ¿Qué se completó ayer?: Módulo de validación de requisitos.
2. ¿Qué se trabajará hoy?: Integración de pagos con pasarela virtual.
3. ¿Existen impedimentos?: Falta de credenciales de API para pruebas de staging (Resuelto).`,
    reflection: "La dinámica de micro-sprints me enseñó la importancia de la Daily Scrum de 15 minutos: responder concretamente qué avancé, qué haré hoy y qué me bloquea mantiene al equipo sincronizado y previene retrasos de última hora.",
    tags: ["SCRUM", "Kanban", "Micro-sprints", "Daily Scrum", "Quiz 3"]
  },
  {
    week: 8,
    date: "6 de julio de 2026",
    time: "Receso Académico",
    modality: "Cierre",
    category: "cierre",
    title: "Cierre Institucional (Receso Lectivo)",
    summary: "Semana no lectiva correspondiente al receso institucional universitario de medio periodo establecido en el calendario académico.",
    activities: [
      "Pausa lectiva institucional programada en el calendario de la universidad.",
      "Aproveché el periodo para repasar y ordenar mis notas sobre Scrum y metodologías ágiles."
    ],
    solutions: "Pausa académica sin asignaciones evaluativas.",
    theory: [
      "Pausa Estratégica: Periodo oportuno para asimilar conceptos teóricos y preparar entregables de cierre."
    ],
    snippet: `// Estado: Receso Institucional (Semana 8)
Estado: Sin lecciones programadas.`,
    reflection: "Aproveché la semana de receso institucional para repasar y asimilar los conceptos teóricos de Scrum, preparándome para la recta final del proyecto y el inicio del módulo de Extreme Programming.",
    tags: ["Receso", "Cierre Institucional"]
  },
  {
    week: 9,
    date: "13 de julio de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Presencial",
    category: "scrum",
    title: "Reanudación de Lecciones & Avance del Proyecto SCRUM",
    summary: "Retomamos las lecciones presenciales tras el receso institucional. Sincronizamos el Product Backlog con mi grupo, integramos los módulos desarrollados y verificamos los entregables para la entrega final del proyecto.",
    activities: [
      "Me reincorporé a las clases presenciales y coordiné las tareas finales con mi equipo de trabajo.",
      "Revisé las historias de usuario pendientes y verifiqué los criterios de aceptación acordados."
    ],
    solutions: "Sincronicé las ramas de código del proyecto y validé de forma cruzada que todos los componentes estuvieran integrados y operativos.",
    theory: [
      "Integración de Incrementos: Proceso mediante el cual cada nuevo fragmento de software se ensambla armónicamente con los incrementos previos sin generar regresiones."
    ],
    snippet: `// Checklist de Integración de Proyecto
- [x] Pruebas unitarias ejecutadas satisfactoriamente.
- [x] Verificación de criterios de aceptación de cada historia.
- [x] Documentación técnica y manual de usuario actualizados.`,
    reflection: "Al reanudar las clases presenciales, comprobé que tener un Product Backlog bien estructurado y ordenado nos permitió a mi equipo y a mí retomar el ritmo de desarrollo de inmediato sin perder tiempo en redefiniciones.",
    tags: ["SCRUM", "Proyecto Grupal", "Integración", "DoD"]
  },
  {
    week: 10,
    date: "20 de julio de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Virtual",
    category: "scrum",
    title: "Sprint Review, Retrospective & Entrega Final de Proyecto SCRUM",
    summary: "Concluimos formalmente el Proyecto de Metodología SCRUM. Realizamos la demostración del incremento en la Sprint Review, analizamos lecciones aprendidas en la Sprint Retrospective y entregamos formalmente la solución terminada.",
    activities: [
      "Presenté y demostré el funcionamiento del incremento de software desarrollado ante el profesor.",
      "Participé activamente en la Sprint Retrospective identificando puntos fuertes y oportunidades de mejora.",
      "Realicé la entrega formal de la documentación y repositorio del proyecto."
    ],
    solutions: "Entregué el proyecto con el 100% de cumplimiento de los criterios de aceptación y la Definition of Done pactada.",
    theory: [
      "Sprint Review: Demostración e inspección del incremento con stakeholders para recibir retroalimentación real.",
      "Sprint Retrospective: Inspección interna del equipo para identificar mejoras concretas en procesos, relaciones y herramientas."
    ],
    snippet: `// Retrospectiva del Proyecto (Lecciones Aprendidas)
1. Lo que funcionó bien: Excelente comunicación y claridad en el Sprint Goal.
2. Área de mejora: Iniciar la automatización de pruebas unitarias desde etapas más tempranas.`,
    reflection: "En la Sprint Retrospective del proyecto Scrum valoré el poder de la mejora continua. Analizar con autocrítica lo que funcionó y lo que debíamos corregir fortaleció nuestra dinámica de trabajo y nos preparó para el proyecto de XP.",
    tags: ["SCRUM Final", "Sprint Review", "Sprint Retrospective", "Entrega Proyecto"]
  },
  {
    week: 11,
    date: "27 de julio de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Virtual",
    category: "xp",
    title: "Introducción a Extreme Programming (XP): Valores & Prácticas",
    summary: "Iniciamos el estudio de Extreme Programming (XP): sus 5 valores (Comunicación, Simplicidad, Retroalimentación, Coraje, Respeto) y las 12 prácticas técnicas de ingeniería de software (Pair Programming, TDD, Integración Continua, Refactorización). Resolví el cuestionario evaluativo de 10 preguntas.",
    activities: [
      "Estudié los recursos y principios de Extreme Programming propuestos por Kent Beck.",
      "Resolví en el entorno virtual el Cuestionario Evaluativo de 10 preguntas sobre prácticas y valores de XP."
    ],
    solutions: "Asimilé las prácticas de excelencia técnica de XP y completé satisfactoriamente el cuestionario de evaluación.",
    theory: [
      "Valores de XP: Comunicación fluida, Simplicidad en diseño, Retroalimentación inmediata, Coraje para refactorizar y Respeto profesional.",
      "12 Prácticas de XP: Pair Programming, TDD, CI, Refactorización, Diseño Simple, Propiedad Colectiva, Entregas Cortas, Metáfora, 40 horas semanales, Cliente en Sitio, Estándares de Código, Juego de Planificación."
    ],
    snippet: `// Ciclo TDD (Test-Driven Development)
1. RED:      Escribir una prueba automatizada que falle antes de escribir código.
2. GREEN:    Escribir el código mínimo necesario para que la prueba pase.
3. REFACTOR: Limpiar el diseño y eliminar duplicaciones manteniendo las pruebas en verde.`,
    reflection: "Estudiar Extreme Programming (XP) me hizo ver que mientras Scrum organiza la gestión del proyecto, XP provee la disciplina técnica para que el código sea de alta calidad. El ciclo TDD (Red-Green-Refactor) cambió mi forma de abordar la escritura de pruebas.",
    tags: ["XP", "Extreme Programming", "Pair Programming", "TDD", "Cuestionario 10"]
  },
  {
    week: 12,
    date: "3 de agosto de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Presencial",
    category: "xp",
    title: "Inicio del Proyecto XP: Pair Programming & Primeras Historias",
    summary: "Comenzamos el Proyecto de Extreme Programming en aula. Me asignaron mi pareja de desarrollo, establecimos la dinámica de Driver & Navigator y construimos las primeras historias de usuario técnicas bajo principios de diseño simple.",
    activities: [
      "Conformé mi pareja de trabajo y configuré el entorno de desarrollo colaborativo.",
      "Implementé las primeras historias de usuario aplicando la técnica de programación en pares."
    ],
    solutions: "Desarrollé en parejas alternando periódicamente los roles de escritura (Driver) y revisión estratégica (Navigator), logrando detectar y corregir errores de lógica antes de compilar.",
    theory: [
      "Pair Programming: Dos programadores en una misma estación; el Driver escribe el código y el Navigator revisa sintaxis, casos borde y estrategia general.",
      "Simple Design: Código que pasa todas las pruebas, no contiene duplicaciones y expresa con claridad la intención del desarrollador."
    ],
    snippet: `// Dinámica de Pair Programming
const sesionPareja = {
  driver: "Sebastián Rodríguez (Escribe la lógica del componente)",
  navigator: "Compañero de Par (Revisa patrones y casos borde)",
  rotacion: "Alternancia cada 30 minutos",
  resultado: "Mayor calidad de código y menor tasa de bugs"
};`,
    reflection: "Trabajar en Pair Programming al inicio me exigió acostumbrarme a compartir pantalla y recibir retroalimentación constante. Sin embargo, al alternar los roles de Driver y Navigator, noté de inmediato cómo reducimos errores de lógica antes de compilar.",
    tags: ["Proyecto XP", "Pair Programming", "Driver & Navigator", "Diseño Simple"]
  },
  {
    week: 13,
    date: "10 de agosto de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Virtual",
    category: "xp",
    title: "Desarrollo Continuo de Historias XP, TDD & Small Releases",
    summary: "Sesión virtual de desarrollo del Proyecto XP. Implementamos historias de usuario intermedias, ejecutamos pruebas unitarias automatizadas continuas, refactorizamos componentes y aplicamos la práctica de Small Releases.",
    activities: [
      "Programé en pareja de forma virtual avanzando en las historias de usuario del sistema.",
      "Ejecuté pruebas unitarias automatizadas y refactoricé módulos para simplificar el código."
    ],
    solutions: "Apliqué la práctica de Small Releases, integrando funcionalidades verificadas cada pocas horas sin romper la rama principal del repositorio.",
    theory: [
      "Small Releases: Despliegues frecuentes de versiones operativas pequeñas pero funcionales.",
      "Integración Continua (CI): Validación automatizada del código con cada integración al repositorio central."
    ],
    snippet: `// Pipeline de Pruebas Automatizadas
Suite de Pruebas: auth.test.js, billing.test.js, records.test.js
Resultados: 18 pruebas ejecutadas, 18 aprobadas (100% de éxito)
Estado: Listo para Small Release`,
    evidences: [
      {
        src: "img/evidencias/evidencia_s13_01.png",
        caption: "Proyecto XP: Interfaz interactiva de Red Social (Grupo 3) con publicaciones, contador de interacciones y reacciones"
      }
    ],
    reflection: "Aplicar la práctica de Small Releases e Integración Continua en el proyecto XP me dio una enorme seguridad: saber que cada pocas horas ejecutamos pruebas unitarias automatizadas me permitió refactorizar sin miedo a romper código existente.",
    tags: ["XP", "Small Releases", "TDD", "Testing", "Virtual"]
  },
  {
    week: 14,
    date: "17 de agosto de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Virtual",
    category: "xp",
    title: "Finalización del Proyecto XP: 20 Historias de Usuario Operativas",
    summary: "Completamos y cerramos las 20 historias de usuario requeridas para el Proyecto XP. Ejecutamos pruebas de integración y regresión, validación cruzada y aseguramos un ritmo sostenible de trabajo.",
    activities: [
      "Implementé y validé las últimas historias de usuario hasta completar las 20 pactadas.",
      "Ejecuté la suite completa de pruebas automatizadas y afiné la documentación técnica."
    ],
    solutions: "Entregué junto a mi pareja las 20 historias de usuario 100% funcionales, testeadas y documentadas.",
    theory: [
      "Ritmo Sostenible: Regla de 40 horas semanales de XP para evitar el agotamiento y mantener la concentración óptima del desarrollador."
    ],
    snippet: `// Resumen de Entrega de Proyecto XP
Total de Historias Completadas: 20 / 20 (100%)
Cobertura de Pruebas: 94.6%
Estado: Aprobado para entrega final`,
    evidences: [
      {
        src: "img/evidencias/evidencia_s14_01.png",
        caption: "Proyecto XP: Implementación de categorías, filtros por tipo, moderación y exportación de respaldos"
      },
      {
        src: "img/evidencias/evidencia_s14_02.png",
        caption: "Proyecto XP: Sistema de comentarios anidados, publicaciones favoritas y paginación en vivo"
      }
    ],
    reflection: "Completar las 20 historias de usuario del proyecto XP respetando el ritmo sostenible (sin horas extra desmedidas) me demostró que la disciplina técnica y la calidad en el código aceleran el desarrollo en lugar de retrasarlo.",
    tags: ["XP Finalizado", "20 Historias", "Pair Programming", "Testing", "Ritmo Sostenible"]
  },
  {
    week: 15,
    date: "24 de agosto de 2026",
    time: "5:00 pm – 8:30 pm",
    modality: "Presencial",
    category: "cierre",
    title: "Cierre del Curso, Entrega del Proyecto XP & Diario de Metodologías",
    summary: "Última lección presencial del cuatrimestre. Presenté formalmente el Proyecto XP, realicé el balance general de lo aprendido y entregué oficialmente este Diario de Metodologías Ágiles.",
    activities: [
      "Participé en la última sesión presencial del curso.",
      "Entregué definitivamente el Proyecto de Extreme Programming (XP).",
      "Presenté y entregué formalmente este Diario de Metodologías Ágiles."
    ],
    solutions: "Consolidé todos mis aprendizajes teóricos y prácticos en este portafolio final de ingeniería.",
    theory: [
      "Síntesis Metodológica: Integración armónica de Scrum (gestión), XP (técnica) y Kanban (flujo) para la formación profesional del ingeniero de software."
    ],
    snippet: `// Acta de Cierre de Curso
Estudiante: Sebastián Rodríguez Mesén (Cédula: 119050023)
Curso:      Metodologías Ágiles de Desarrollo de Software
Profesor:   Jonathan Vindas Benavides
Periodo:    Mayo — Agosto 2026
Estado:     15 Semanas Completadas con Éxito`,
    reflection: "Al concluir este curso, reflexiono sobre mi crecimiento: aprendí que la verdadera ingeniería de software no es solo escribir código, sino colaborar con empatía, aplicar rigor metodológico y entregar soluciones reales que beneficien a los usuarios.",
    tags: ["Cierre de Curso", "Entrega Final", "Diario de Metodologías", "Proyecto XP"]
  }
];

// Estado Global
let currentFilter = "all";
let currentSearch = "";
let allExpanded = false;

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderWeeklyEntries();
  setupEvents();
});

// 1. Renderizado de Entradas Semanales
function renderWeeklyEntries() {
  const container = document.getElementById("entries-container");
  const countEl = document.getElementById("entries-count");
  if (!container) return;

  const filtered = ACADEMIC_WEEKS.filter(item => {
    if (currentFilter !== "all" && item.category !== currentFilter) {
      return false;
    }
    if (currentSearch.trim() !== "") {
      const q = currentSearch.toLowerCase();
      const matchNum = `semana ${item.week}`.includes(q) || `${item.week}` === q;
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchSummary = item.summary.toLowerCase().includes(q);
      const matchDate = item.date.toLowerCase().includes(q);
      const matchTags = item.tags.some(t => t.toLowerCase().includes(q));
      const matchSolutions = item.solutions.toLowerCase().includes(q);
      return matchNum || matchTitle || matchSummary || matchDate || matchTags || matchSolutions;
    }
    return true;
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} de 15 registros`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="overview-box text-center py-5">
        <i class="bi bi-search text-muted fs-3 mb-2 d-block"></i>
        <h4 class="h6 fw-bold mb-1">No se encontraron registros</h4>
        <p class="text-secondary mb-3" style="font-size: 0.85rem;">
          No hay semanas que coincidan con la búsqueda "<b>${escapeHtml(currentSearch)}</b>".
        </p>
        <button class="btn-clean" onclick="resetFilters()">
          Reestablecer búsqueda
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    let modeText = item.modality;
    return `
      <article class="entry-card" id="semana-${item.week}">
        <div class="entry-card-header" onclick="toggleEntry(${item.week})">
          <div class="d-flex align-items-center gap-3">
            <span class="entry-number">Semana ${item.week < 10 ? '0' + item.week : item.week}</span>
            <div>
              <h3 class="entry-title">${item.title}</h3>
              <div class="entry-date">
                <i class="bi bi-calendar-event me-1"></i> ${item.date} • ${item.time}
              </div>
            </div>
          </div>
          <div class="d-flex align-items-center gap-2">
            <span class="mode-badge-clean">${modeText}</span>
            <i class="bi bi-chevron-down text-muted" id="chevron-${item.week}" style="font-size: 0.85rem; transition: transform 0.2s;"></i>
          </div>
        </div>

        <div class="entry-card-body" id="body-${item.week}" style="display: ${allExpanded ? 'block' : 'none'};">
          <!-- Resumen de la Lección -->
          <div class="entry-block">
            <div class="section-label-clean"><i class="bi bi-info-circle"></i> Resumen de la Lección</div>
            <p class="text-secondary mb-0" style="font-size: 0.88rem;">${item.summary}</p>
          </div>

          <!-- Actividades Desarrolladas -->
          <div class="entry-block">
            <div class="section-label-clean"><i class="bi bi-list-check"></i> Actividades que Realicé en Clase</div>
            <ul class="text-secondary ps-3 mb-0" style="font-size: 0.86rem;">
              ${item.activities.map(act => `<li class="mb-1">${act}</li>`).join('')}
            </ul>
          </div>

          <!-- Soluciones Técnicas & Prácticas -->
          <div class="entry-block">
            <div class="section-label-clean"><i class="bi bi-gear"></i> Soluciones Técnicas Implementadas</div>
            <p class="text-secondary mb-0" style="font-size: 0.86rem;">${item.solutions}</p>
          </div>

          <!-- Snippet o Modelo Aplicado -->
          <div class="entry-block">
            <div class="section-label-clean"><i class="bi bi-code-slash"></i> Estructura Técnica Aplicada</div>
            <pre class="code-snippet-clean mb-0"><code>${escapeHtml(item.snippet)}</code></pre>
          </div>

          <!-- Evidencias Visuales del Trabajo -->
          ${item.evidences && item.evidences.length > 0 ? `
          <div class="entry-block">
            <div class="section-label-clean"><i class="bi bi-images"></i> Evidencias Visuales del Trabajo</div>
            <div class="evidence-grid">
              ${item.evidences.map((ev, idx) => `
                <div class="evidence-item" onclick="openLightbox('${ev.src}', '${escapeHtml(ev.caption)}')">
                  <div class="evidence-img-wrap">
                    <img src="${ev.src}" alt="${escapeHtml(ev.caption)}" loading="lazy" class="evidence-thumb">
                    <div class="evidence-overlay">
                      <i class="bi bi-arrows-fullscreen"></i> Ver evidencia
                    </div>
                  </div>
                  <div class="evidence-caption">${escapeHtml(ev.caption)}</div>
                </div>
              `).join('')}
            </div>
          </div>
          ` : ''}

          <!-- Conceptos Teóricos -->
          <div class="entry-block">
            <div class="section-label-clean"><i class="bi bi-book"></i> Conceptos Clave de Ingeniería</div>
            <ul class="text-secondary ps-3 mb-0" style="font-size: 0.86rem;">
              ${item.theory.map(t => `<li class="mb-1">${t}</li>`).join('')}
            </ul>
          </div>

          <!-- Reflexión Personal de Sebastián -->
          <div class="entry-block">
            <div class="section-label-clean"><i class="bi bi-chat-left-quote"></i> Mi Reflexión Personal</div>
            <div class="reflection-clean">
              "${item.reflection}"
            </div>
          </div>

          <!-- Etiquetas -->
          <div class="d-flex flex-wrap gap-1 mt-3">
            ${item.tags.map(t => `<span class="mode-badge-clean">${t}</span>`).join('')}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// 2. Control de Acordeón / Colapsar y Expandir
function toggleEntry(weekNum) {
  const body = document.getElementById(`body-${weekNum}`);
  const chevron = document.getElementById(`chevron-${weekNum}`);
  if (!body) return;

  const isHidden = body.style.display === "none" || body.style.display === "";
  body.style.display = isHidden ? "block" : "none";
  if (chevron) {
    chevron.style.transform = isHidden ? "rotate(180deg)" : "rotate(0deg)";
  }
}

function toggleAllEntries() {
  allExpanded = !allExpanded;
  const toggleBtn = document.getElementById("toggle-all-btn");
  if (toggleBtn) {
    toggleBtn.innerHTML = allExpanded ? 
      `<i class="bi bi-arrows-collapse me-1"></i> Colapsar todas` : 
      `<i class="bi bi-arrows-expand me-1"></i> Expandir todas`;
  }
  renderWeeklyEntries();
}

// 3. Configuración de Eventos y Filtros
function setupEvents() {
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value;
      renderWeeklyEntries();
    });
  }

  const filterBtns = document.querySelectorAll(".filter-btn-pill");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter") || "all";
      renderWeeklyEntries();
    });
  });

  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", toggleTheme);
  }

  // Atajos de teclado
  document.addEventListener("keydown", (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault();
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    }
    if (e.key.toLowerCase() === "t" && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      toggleTheme();
    }
  });
}

function resetFilters() {
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.value = "";
  currentSearch = "";
  currentFilter = "all";

  const filterBtns = document.querySelectorAll(".filter-btn-pill");
  filterBtns.forEach(b => {
    if (b.getAttribute("data-filter") === "all") b.classList.add("active");
    else b.classList.remove("active");
  });

  renderWeeklyEntries();
}

// 4. Manejo de Tema (Claro / Oscuro)
function initTheme() {
  const saved = localStorage.getItem("minimal_journal_theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeIcon(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const newTheme = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("minimal_journal_theme", newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  const icon = document.getElementById("theme-toggle-icon");
  if (icon) {
    icon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon";
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// 5. Manejo de Lightbox para Evidencias
function openLightbox(src, caption) {
  const modal = document.getElementById("evidence-lightbox");
  const img = document.getElementById("lightbox-img");
  const cap = document.getElementById("lightbox-caption");
  if (!modal || !img || !cap) return;

  img.src = src;
  cap.textContent = caption;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox(e) {
  const modal = document.getElementById("evidence-lightbox");
  if (!modal) return;
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
  }
});

window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.toggleEntry = toggleEntry;
window.toggleAllEntries = toggleAllEntries;
window.resetFilters = resetFilters;
window.toggleTheme = toggleTheme;
