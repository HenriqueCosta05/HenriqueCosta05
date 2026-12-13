// Project documents for scripts/seed-projects.mjs.
// Every text is a [en, es, pt] triple. Facts come from each repository's README.
// startDate and endDate are omitted on purpose: the READMEs do not state them.
// status is set only where the README states it.

const OWNER = "https://github.com/HenriqueCosta05";

const SECTION_TITLES = {
  features: ["Key features", "Funcionalidades principales", "Principais funcionalidades"],
  challenges: ["Technical challenges", "Desafíos técnicos", "Desafios técnicos"],
};

const VIEW_CODE_TEXT = ["View source code", "Ver código fuente", "Ver código-fonte"];

export const projects = [
  {
    slug: "offline-messaging-poc",
    repo: "Offline-Messaging-POC",
    name: "Offline Messaging POC",
    projectType: "mobile",
    status: "ongoing",
    skills: ["*Expo", "*React Native", "*TypeScript", "React", "Nx", "Python", "Matrix", "Redux Toolkit"],
    short: [
      "Proof of concept for messaging without internet. Devices talk over the Offline Protocol mesh (Bluetooth LE and Wi-Fi Direct), and accounts and encrypted chats use Matrix.",
      "Prueba de concepto de mensajería sin internet. Los dispositivos se comunican por la malla Offline Protocol (Bluetooth LE y Wi-Fi Direct), y las cuentas y los chats cifrados usan Matrix.",
      "Prova de conceito de mensageria sem internet. Os dispositivos conversam pela malha Offline Protocol (Bluetooth LE e Wi-Fi Direct), e as contas e os chats criptografados usam Matrix.",
    ],
    highlights: [
      [
        "Mesh transport over Bluetooth LE and Wi-Fi Direct",
        "End-to-end encrypted chats through Matrix",
        "Nx monorepo with an Expo app, a React 19 web app and a Python bridge",
      ],
      [
        "Transporte en malla por Bluetooth LE y Wi-Fi Direct",
        "Chats con cifrado de extremo a extremo mediante Matrix",
        "Monorepo Nx con una app Expo, una app web React 19 y un puente en Python",
      ],
      [
        "Transporte em malha por Bluetooth LE e Wi-Fi Direct",
        "Chats com criptografia de ponta a ponta via Matrix",
        "Monorepo Nx com um app Expo, um app web React 19 e uma ponte em Python",
      ],
    ],
    features: {
      description: [
        "The repository is an Nx monorepo with three apps and shared packages.",
        "El repositorio es un monorepo Nx con tres apps y paquetes compartidos.",
        "O repositório é um monorepo Nx com três apps e pacotes compartilhados.",
      ],
      list: [
        [
          "Expo app for iOS, Android and web that signs in to Matrix",
          "React 19 web app built with Rsbuild, MUI, Redux Toolkit, react-i18next and MSW",
          "Python WebSocket bridge that hosts the SDK for the browser",
          "Shared packages: messaging-domain, matrix-adapter, state, i18n and ui",
        ],
        [
          "App Expo para iOS, Android y web que inicia sesión en Matrix",
          "App web React 19 con Rsbuild, MUI, Redux Toolkit, react-i18next y MSW",
          "Puente WebSocket en Python que aloja el SDK para el navegador",
          "Paquetes compartidos: messaging-domain, matrix-adapter, state, i18n y ui",
        ],
        [
          "App Expo para iOS, Android e web que faz login no Matrix",
          "App web React 19 com Rsbuild, MUI, Redux Toolkit, react-i18next e MSW",
          "Ponte WebSocket em Python que hospeda o SDK para o navegador",
          "Pacotes compartilhados: messaging-domain, matrix-adapter, state, i18n e ui",
        ],
      ],
    },
    challenges: {
      description: [
        "The SDK has no browser build, and the code has not run on real hardware yet.",
        "El SDK no tiene build para navegador, y el código aún no se ejecutó en hardware real.",
        "O SDK não tem build para navegador, e o código ainda não rodou em hardware real.",
      ],
      list: [
        [
          "The web app reaches the SDK through a WebSocket bridge on ws://127.0.0.1:8765 using JSON frames",
          "Module-boundary rules are enforced by tests in tools/boundaries",
          "The code is unit-tested, but nothing has run on a real iOS or Android device and the app has not signed in to matrix.org",
        ],
        [
          "La app web llega al SDK por un puente WebSocket en ws://127.0.0.1:8765 con tramas JSON",
          "Las reglas de límites entre módulos se verifican con pruebas en tools/boundaries",
          "El código tiene pruebas unitarias, pero nada se ejecutó en un dispositivo iOS o Android real y la app no inició sesión en matrix.org",
        ],
        [
          "O app web acessa o SDK por uma ponte WebSocket em ws://127.0.0.1:8765 com quadros JSON",
          "As regras de limite entre módulos são verificadas por testes em tools/boundaries",
          "O código tem testes unitários, mas nada rodou em um dispositivo iOS ou Android real e o app não fez login no matrix.org",
        ],
      ],
    },
  },
  {
    slug: "agendai",
    repo: "Agendai",
    name: "Agendai",
    projectType: "api",
    status: "ongoing",
    skills: ["*NestJS", "*PostgreSQL", "*TypeScript", "Docker", "Prometheus", "OpenTelemetry"],
    short: [
      "Multi-tenant scheduling API for clinics, built with NestJS, PostgreSQL and Docker Compose, with Prometheus metrics.",
      "API de agendamiento multi-tenant para clínicas, construida con NestJS, PostgreSQL y Docker Compose, con métricas de Prometheus.",
      "API de agendamento multi-tenant para clínicas, construída com NestJS, PostgreSQL e Docker Compose, com métricas do Prometheus.",
    ],
    highlights: [
      [
        "Every row and query is scoped by tenant_id",
        "Idempotent bookings and group classes with a capacity enforced by the database",
        "Reminders through a transactional outbox and pg-boss",
      ],
      [
        "Cada fila y consulta se limita por tenant_id",
        "Reservas idempotentes y clases grupales con capacidad aplicada por la base de datos",
        "Recordatorios mediante un outbox transaccional y pg-boss",
      ],
      [
        "Cada linha e consulta é limitada por tenant_id",
        "Agendamentos idempotentes e aulas em grupo com capacidade garantida pelo banco de dados",
        "Lembretes por meio de um outbox transacional e pg-boss",
      ],
    ],
    features: {
      description: [
        "Each clinic is a tenant. The API covers authentication, scheduling and observability.",
        "Cada clínica es un tenant. La API cubre autenticación, agendamiento y observabilidad.",
        "Cada clínica é um tenant. A API cobre autenticação, agendamento e observabilidade.",
      ],
      list: [
        [
          "Role-based auth (admin, professional, client) with sign-up, sign-in and refresh tokens",
          "CRUDs for units, services and professionals, plus availability and bookings with rescheduling",
          "Cancellation with a 12 hour policy and a 7 day block after 3 absences",
          "Group classes with a waitlist and 30 minute offers",
          "OpenAPI at /docs, problem+json errors, rate limit, OpenTelemetry spans and Prometheus metrics at /metrics",
        ],
        [
          "Autenticación por roles (admin, professional, client) con registro, inicio de sesión y refresh tokens",
          "CRUDs de unidades, servicios y profesionales, además de disponibilidad y reservas con reprogramación",
          "Cancelación con política de 12 horas y bloqueo de 7 días tras 3 ausencias",
          "Clases grupales con lista de espera y ofertas de 30 minutos",
          "OpenAPI en /docs, errores problem+json, rate limit, spans de OpenTelemetry y métricas de Prometheus en /metrics",
        ],
        [
          "Autenticação por papéis (admin, professional, client) com cadastro, login e refresh tokens",
          "CRUDs de unidades, serviços e profissionais, além de disponibilidade e agendamentos com remarcação",
          "Cancelamento com política de 12 horas e bloqueio de 7 dias após 3 faltas",
          "Aulas em grupo com lista de espera e ofertas de 30 minutos",
          "OpenAPI em /docs, erros problem+json, rate limit, spans do OpenTelemetry e métricas do Prometheus em /metrics",
        ],
      ],
    },
    challenges: {
      description: [
        "Scheduling needs isolation between clinics and correctness under concurrency.",
        "El agendamiento exige aislamiento entre clínicas y corrección bajo concurrencia.",
        "O agendamento exige isolamento entre clínicas e correção sob concorrência.",
      ],
      list: [
        [
          "Tenant scoping: every query uses the tenant in the caller's access token",
          "Group class capacity is enforced by the database, not by application code",
          "Reminders 24 and 2 hours ahead use a transactional outbox so they are not lost",
          "Not implemented yet: schedule and time-off management, deployment, and the WhatsApp and Google Calendar integrations",
        ],
        [
          "Aislamiento por tenant: cada consulta usa el tenant del token de acceso de quien llama",
          "La capacidad de las clases grupales la aplica la base de datos, no el código de la aplicación",
          "Los recordatorios 24 y 2 horas antes usan un outbox transaccional para que no se pierdan",
          "Aún no implementado: gestión de horarios y ausencias, despliegue, y las integraciones con WhatsApp y Google Calendar",
        ],
        [
          "Isolamento por tenant: toda consulta usa o tenant do token de acesso de quem chama",
          "A capacidade das aulas em grupo é garantida pelo banco de dados, não pelo código da aplicação",
          "Os lembretes 24 e 2 horas antes usam um outbox transacional para não se perderem",
          "Ainda não implementado: gestão de horários e folgas, deploy, e as integrações com WhatsApp e Google Calendar",
        ],
      ],
    },
  },
  {
    slug: "mobilebridge",
    repo: "MobileBridge",
    name: "MobileBridge",
    projectType: "cli",
    status: "ongoing",
    skills: ["*Rust", "*Android", "adb", "Perfetto"],
    short: [
      "Rust CLI that records and analyzes how mobile apps interact with the operating system on physical devices. Android works over adb, and iOS is planned.",
      "CLI en Rust que registra y analiza cómo las apps móviles interactúan con el sistema operativo en dispositivos físicos. Android funciona por adb, e iOS está planificado.",
      "CLI em Rust que registra e analisa como apps móveis interagem com o sistema operacional em dispositivos físicos. O Android funciona via adb, e o iOS está planejado.",
    ],
    highlights: [
      [
        "Collects logcat, process, Perfetto and dumpsys data",
        "Normalizes everything into one event model",
        "Links each finding to the events that support it",
      ],
      [
        "Recolecta datos de logcat, procesos, Perfetto y dumpsys",
        "Normaliza todo en un único modelo de eventos",
        "Vincula cada hallazgo con los eventos que lo respaldan",
      ],
      [
        "Coleta dados de logcat, processos, Perfetto e dumpsys",
        "Normaliza tudo em um único modelo de eventos",
        "Vincula cada achado aos eventos que o sustentam",
      ],
    ],
    features: {
      description: [
        "Milestone 1 (Android collection MVP, pre-release). It works on non-rooted devices through adb.",
        "Hito 1 (MVP de recolección en Android, pre-lanzamiento). Funciona en dispositivos sin root mediante adb.",
        "Marco 1 (MVP de coleta no Android, pré-lançamento). Funciona em dispositivos sem root via adb.",
      ],
      list: [
        [
          "Four collectors: logcat, processes, perfetto and services (dumpsys)",
          "Sessions stored locally, then analyzed, shown as a timeline or exported as a tar.gz",
          "mobile-bridge doctor checks the host, adb and device capabilities",
          "Crashes, native crashes, ANRs and foreground or background changes are detected",
        ],
        [
          "Cuatro recolectores: logcat, processes, perfetto y services (dumpsys)",
          "Sesiones guardadas localmente, luego analizadas, mostradas como línea de tiempo o exportadas como tar.gz",
          "mobile-bridge doctor revisa el host, adb y las capacidades del dispositivo",
          "Se detectan crashes, crashes nativos, ANRs y cambios entre primer y segundo plano",
        ],
        [
          "Quatro coletores: logcat, processes, perfetto e services (dumpsys)",
          "Sessões salvas localmente, depois analisadas, exibidas como linha do tempo ou exportadas como tar.gz",
          "mobile-bridge doctor verifica o host, o adb e as capacidades do dispositivo",
          "Crashes, crashes nativos, ANRs e mudanças entre primeiro e segundo plano são detectados",
        ],
      ],
    },
    challenges: {
      description: [
        "Collection must keep working when a device cannot provide every source.",
        "La recolección debe seguir funcionando cuando un dispositivo no puede ofrecer todas las fuentes.",
        "A coleta precisa continuar funcionando quando um dispositivo não oferece todas as fontes.",
      ],
      list: [
        [
          "Collectors are probed first, and one that cannot run is skipped with an explanation",
          "A collector that fails mid-session is recorded as a gap while the others keep going",
          "Every event keeps its raw source line",
          "iOS support is planned and not implemented",
        ],
        [
          "Los recolectores se prueban primero, y el que no puede ejecutarse se omite con una explicación",
          "Un recolector que falla a mitad de sesión se registra como una brecha mientras los demás continúan",
          "Cada evento conserva su línea de origen sin procesar",
          "El soporte para iOS está planificado y no implementado",
        ],
        [
          "Os coletores são testados antes, e o que não pode rodar é ignorado com uma explicação",
          "Um coletor que falha no meio da sessão é registrado como lacuna enquanto os outros continuam",
          "Cada evento mantém sua linha de origem bruta",
          "O suporte a iOS está planejado e não implementado",
        ],
      ],
    },
  },
  {
    slug: "lumina-auth",
    repo: "Lumina-Auth",
    name: "Lumina Auth",
    projectType: "api",
    skills: ["*Node.js", "*TypeScript", "*Express", "Prisma", "PostgreSQL", "Jest"],
    short: [
      "Centralized identity service that sits between client applications and identity providers, with stateless JWT sessions.",
      "Servicio de identidad centralizado que se sitúa entre las aplicaciones cliente y los proveedores de identidad, con sesiones JWT sin estado.",
      "Serviço de identidade centralizado que fica entre as aplicações cliente e os provedores de identidade, com sessões JWT stateless.",
    ],
    highlights: [
      [
        "Abstraction layer over identity providers",
        "Stateless JWT-based architecture",
        "Multi-tenant administration and social login",
      ],
      [
        "Capa de abstracción sobre los proveedores de identidad",
        "Arquitectura sin estado basada en JWT",
        "Administración multi-tenant e inicio de sesión social",
      ],
      [
        "Camada de abstração sobre os provedores de identidade",
        "Arquitetura stateless baseada em JWT",
        "Administração multi-tenant e login social",
      ],
    ],
    features: {
      description: [
        "A secure and configurable identity management service.",
        "Un servicio de gestión de identidad seguro y configurable.",
        "Um serviço de gestão de identidade seguro e configurável.",
      ],
      list: [
        [
          "Built on Node.js 24, TypeScript and Express 5",
          "Prisma 7 with PostgreSQL 14+",
          "Tests with Jest 30",
          "Reference docs for the API, development, and multi-tenant admin with social login",
        ],
        [
          "Construido sobre Node.js 24, TypeScript y Express 5",
          "Prisma 7 con PostgreSQL 14+",
          "Pruebas con Jest 30",
          "Documentación de referencia de la API, el desarrollo y la administración multi-tenant con inicio de sesión social",
        ],
        [
          "Construído sobre Node.js 24, TypeScript e Express 5",
          "Prisma 7 com PostgreSQL 14+",
          "Testes com Jest 30",
          "Documentação de referência da API, do desenvolvimento e da administração multi-tenant com login social",
        ],
      ],
    },
    challenges: {
      description: [
        "One service has to serve many client applications and identity providers.",
        "Un solo servicio debe atender a muchas aplicaciones cliente y proveedores de identidad.",
        "Um único serviço precisa atender muitas aplicações cliente e provedores de identidade.",
      ],
      list: [
        [
          "Standardize authentication across different identity providers",
          "Keep identity verification scalable with stateless JWTs",
          "Keep compliance and cryptographic details out of individual product teams",
        ],
        [
          "Estandarizar la autenticación entre distintos proveedores de identidad",
          "Mantener la verificación de identidad escalable con JWT sin estado",
          "Mantener los detalles de cumplimiento y criptografía fuera de cada equipo de producto",
        ],
        [
          "Padronizar a autenticação entre diferentes provedores de identidade",
          "Manter a verificação de identidade escalável com JWTs stateless",
          "Manter detalhes de compliance e criptografia fora de cada time de produto",
        ],
      ],
    },
  },
  {
    slug: "qlscanner",
    repo: "QLScanner",
    name: "QLScanner",
    projectType: "cli",
    skills: ["*Node.js", "*CodeQL", "JavaScript", "TypeScript"],
    short: [
      "Zero-setup CodeQL pre-commit scanner for JavaScript and TypeScript, available as a CLI and as an HTTP API.",
      "Escáner CodeQL para pre-commit sin configuración, para JavaScript y TypeScript, disponible como CLI y como API HTTP.",
      "Scanner CodeQL de pre-commit sem configuração, para JavaScript e TypeScript, disponível como CLI e como API HTTP.",
    ],
    highlights: [
      [
        "Installs and updates CodeQL by itself",
        "Runs the official CodeQL security and quality query suite",
        "Readable Markdown reports",
      ],
      [
        "Instala y actualiza CodeQL por sí solo",
        "Ejecuta el conjunto oficial de consultas de seguridad y calidad de CodeQL",
        "Informes legibles en Markdown",
      ],
      [
        "Instala e atualiza o CodeQL sozinho",
        "Executa o conjunto oficial de consultas de segurança e qualidade do CodeQL",
        "Relatórios legíveis em Markdown",
      ],
    ],
    features: {
      description: [
        "A Node.js package that bundles and manages CodeQL for local and API use.",
        "Un paquete de Node.js que incluye y gestiona CodeQL para uso local y por API.",
        "Um pacote Node.js que empacota e gerencia o CodeQL para uso local e por API.",
      ],
      list: [
        [
          "Scan with qlscanner scan (alias qlscan)",
          "JavaScript/TypeScript, Python, Java, C# and Go",
          "Custom queries run beside the default suite, in append mode",
          "CodeQL from PATH or managed by QLScanner, with updates",
          "Multi-threaded scans",
        ],
        [
          "Escaneo con qlscanner scan (alias qlscan)",
          "JavaScript/TypeScript, Python, Java, C# y Go",
          "Las consultas personalizadas se ejecutan junto al conjunto por defecto, en modo append",
          "CodeQL desde el PATH o gestionado por QLScanner, con actualizaciones",
          "Escaneos con múltiples hilos",
        ],
        [
          "Escaneie com qlscanner scan (alias qlscan)",
          "JavaScript/TypeScript, Python, Java, C# e Go",
          "Consultas personalizadas rodam junto do conjunto padrão, em modo append",
          "CodeQL do PATH ou gerenciado pelo QLScanner, com atualizações",
          "Scans com múltiplas threads",
        ],
      ],
    },
    challenges: {
      description: [
        "The tool removes CodeQL setup work and keeps one engine behind two interfaces.",
        "La herramienta elimina la configuración de CodeQL y mantiene un solo motor detrás de dos interfaces.",
        "A ferramenta elimina a configuração do CodeQL e mantém um único motor atrás de duas interfaces.",
      ],
      list: [
        [
          "Manage the CodeQL install and query packs without user setup",
          "Serve the same engine through a local CLI and an HTTP API",
          "Require an explicit primary language in every CLI and API request",
        ],
        [
          "Gestionar la instalación de CodeQL y los paquetes de consultas sin configuración del usuario",
          "Servir el mismo motor mediante una CLI local y una API HTTP",
          "Exigir un lenguaje principal explícito en cada solicitud de la CLI y la API",
        ],
        [
          "Gerenciar a instalação do CodeQL e os pacotes de consultas sem configuração do usuário",
          "Servir o mesmo motor por uma CLI local e uma API HTTP",
          "Exigir uma linguagem principal explícita em cada requisição da CLI e da API",
        ],
      ],
    },
  },
  {
    slug: "laya-llm-connector",
    repo: "Laya-LLM-Connector",
    name: "Laya LLM Connector",
    projectType: "cli",
    skills: ["*Python", "*MCP", "Claude Code", "uv"],
    short: [
      "Gateway between Laya, a local decision engine that does not generate text, and Claude Code. Results reach Claude in as few tokens as possible.",
      "Puerta de enlace entre Laya, un motor de decisión local que no genera texto, y Claude Code. Los resultados llegan a Claude con la menor cantidad de tokens posible.",
      "Gateway entre o Laya, um motor de decisão local que não gera texto, e o Claude Code. Os resultados chegam ao Claude no menor número de tokens possível.",
    ],
    highlights: [
      [
        "UserPromptSubmit hook that injects a one-line classification per prompt",
        "MCP server with laya_classify, laya_filter_sources and laya_check_claim",
        "Local daemon with origin-based authentication",
      ],
      [
        "Hook UserPromptSubmit que inyecta una línea de clasificación por prompt",
        "Servidor MCP con laya_classify, laya_filter_sources y laya_check_claim",
        "Daemon local con autenticación por origen",
      ],
      [
        "Hook UserPromptSubmit que injeta uma linha de classificação por prompt",
        "Servidor MCP com laya_classify, laya_filter_sources e laya_check_claim",
        "Daemon local com autenticação por origem",
      ],
    ],
    features: {
      description: [
        "Three parts: a hook, an MCP server and a local daemon.",
        "Tres partes: un hook, un servidor MCP y un daemon local.",
        "Três partes: um hook, um servidor MCP e um daemon local.",
      ],
      list: [
        [
          "The hook calls Laya on every prompt and blocks prompts with pasted secrets",
          "Warnings and model suggestions are shown only to the user",
          "MCP tools classify items in batches, and take paths instead of pasted content",
          "The daemon needs no key from the local machine, and other origins send Authorization: Bearer <remote_key>",
        ],
        [
          "El hook llama a Laya en cada prompt y bloquea los prompts con secretos pegados",
          "Las advertencias y sugerencias de modelo se muestran solo al usuario",
          "Las herramientas MCP clasifican elementos en lote y reciben rutas en lugar de contenido pegado",
          "El daemon no pide clave a la máquina local, y los otros orígenes envían Authorization: Bearer <remote_key>",
        ],
        [
          "O hook chama o Laya a cada prompt e bloqueia prompts com segredos colados",
          "Avisos e sugestões de modelo aparecem só para o usuário",
          "As ferramentas MCP classificam itens em lote e recebem caminhos em vez de conteúdo colado",
          "O daemon não exige chave da própria máquina, e outras origens enviam Authorization: Bearer <remote_key>",
        ],
      ],
    },
    challenges: {
      description: [
        "The connector has to stay cheap in tokens and safe across machines.",
        "El conector debe ser barato en tokens y seguro entre máquinas.",
        "O conector precisa ser barato em tokens e seguro entre máquinas.",
      ],
      list: [
        [
          "Return results to Claude in the fewest tokens possible",
          "The laya-multilingual checkpoint needs about 2 GB of free RAM and 1.5 GB of disk, and a GPU is optional",
          "On WSL the daemon trusts the gateway range 172.16.0.0/12, so with netsh portproxy or mirrored networking external traffic skips the remote_key",
        ],
        [
          "Devolver los resultados a Claude con la menor cantidad de tokens posible",
          "El checkpoint laya-multilingual necesita unos 2 GB de RAM libre y 1,5 GB de disco, y la GPU es opcional",
          "En WSL el daemon confía en el rango de la puerta de enlace 172.16.0.0/12, así que con netsh portproxy o red en modo mirrored el tráfico externo omite la remote_key",
        ],
        [
          "Devolver os resultados ao Claude no menor número de tokens possível",
          "O checkpoint laya-multilingual precisa de cerca de 2 GB de RAM livre e 1,5 GB de disco, e a GPU é opcional",
          "No WSL o daemon confia na faixa do gateway 172.16.0.0/12, então com netsh portproxy ou rede em modo mirrored o tráfego externo ignora a remote_key",
        ],
      ],
    },
  },
  {
    slug: "replay-engine",
    repo: "ReplayEngine",
    name: "Replay Engine",
    projectType: "cli",
    skills: ["*TypeScript", "*Playwright", "Node.js", "ESLint"],
    short: [
      "Blackbox Playwright-powered CLI for recording user journeys on any website, saving them as reusable templates, grouping them into playbooks, and running them under different locally-registered user profiles.",
      "CLI blackbox basada en Playwright para grabar recorridos de usuario en cualquier sitio web, guardarlos como plantillas reutilizables, agruparlos en playbooks y ejecutarlos con distintos perfiles de usuario registrados localmente.",
      "CLI blackbox baseada em Playwright para gravar jornadas de usuário em qualquer site, salvá-las como templates reutilizáveis, agrupá-las em playbooks e executá-las sob diferentes perfis de usuário registrados localmente.",
    ],
    highlights: [
      [
        "Records journeys by driving playwright codegen",
        "Promotes journeys to parameterized templates",
        "Runs playbooks with pass, fail and skip reporting",
      ],
      [
        "Graba recorridos usando playwright codegen",
        "Convierte recorridos en plantillas parametrizadas",
        "Ejecuta playbooks con reporte de éxito, fallo y omitido",
      ],
      [
        "Grava jornadas usando o playwright codegen",
        "Promove jornadas a templates parametrizados",
        "Executa playbooks com relatório de sucesso, falha e ignorado",
      ],
    ],
    features: {
      description: [
        "Journeys, templates, playbooks and profiles are the four building blocks.",
        "Recorridos, plantillas, playbooks y perfiles son los cuatro bloques de construcción.",
        "Jornadas, templates, playbooks e perfis são os quatro blocos de construção.",
      ],
      list: [
        [
          "Record a journey against a live site",
          "Promote a journey to a template so the same flow replays with different input values",
          "Compose journeys and templates into a playbook that runs a whole suite in one command",
          "Register profiles: anonymous, storage-state based, or backed by a login journey",
        ],
        [
          "Graba un recorrido contra un sitio en vivo",
          "Convierte un recorrido en plantilla para repetir el mismo flujo con otros valores de entrada",
          "Combina recorridos y plantillas en un playbook que ejecuta toda una suite con un comando",
          "Registra perfiles: anónimo, basado en storage state o respaldado por un recorrido de login",
        ],
        [
          "Grave uma jornada contra um site no ar",
          "Promova uma jornada a template para repetir o mesmo fluxo com outros valores de entrada",
          "Componha jornadas e templates em um playbook que roda uma suíte inteira com um comando",
          "Registre perfis: anônimo, baseado em storage state ou apoiado por uma jornada de login",
        ],
      ],
    },
    challenges: {
      description: [
        "The CLI keeps its layers separate and its default test suite fast.",
        "La CLI mantiene sus capas separadas y su suite de pruebas por defecto rápida.",
        "A CLI mantém suas camadas separadas e a suíte de testes padrão rápida.",
      ],
      list: [
        [
          "Clean Architecture boundaries enforced by eslint-plugin-boundaries",
          "Domain and application tests do no I/O, and adapter tests that need a real browser run separately",
          "Authenticated sessions carry over without logging in again on every run",
        ],
        [
          "Límites de Clean Architecture verificados con eslint-plugin-boundaries",
          "Las pruebas de dominio y aplicación no hacen I/O, y las de adaptadores que necesitan un navegador real se ejecutan aparte",
          "Las sesiones autenticadas se reutilizan sin iniciar sesión de nuevo en cada ejecución",
        ],
        [
          "Limites da Clean Architecture verificados pelo eslint-plugin-boundaries",
          "Testes de domínio e aplicação não fazem I/O, e os de adaptadores que precisam de um navegador real rodam separados",
          "Sessões autenticadas são reaproveitadas sem novo login a cada execução",
        ],
      ],
    },
  },
  {
    slug: "chaos-api",
    repo: "Chaos-API",
    name: "Chaos API",
    projectType: "api",
    skills: ["*Go", "Docker", "Prometheus", "Grafana", "YAML"],
    short: [
      "Controlled chaos for HTTP services: a configurable reverse proxy that injects latency, errors, timeouts, disconnects, truncation and payload corruption to validate API resilience before production.",
      "Caos controlado para servicios HTTP: un proxy inverso configurable que inyecta latencia, errores, timeouts, desconexiones, truncamiento y corrupción de payload para validar la resiliencia de las APIs antes de producción.",
      "Caos controlado para serviços HTTP: um proxy reverso configurável que injeta latência, erros, timeouts, desconexões, truncamento e corrupção de payload para validar a resiliência de APIs antes da produção.",
    ],
    highlights: [
      [
        "Single binary of about 15 MB, with no sidecar and no Kubernetes",
        "Chaos policies in YAML and through a REST API",
        "Built for CI/CD pipelines",
      ],
      [
        "Binario único de unos 15 MB, sin sidecar y sin Kubernetes",
        "Políticas de caos en YAML y mediante una API REST",
        "Hecho para pipelines de CI/CD",
      ],
      [
        "Binário único de cerca de 15 MB, sem sidecar e sem Kubernetes",
        "Políticas de caos em YAML e por uma API REST",
        "Feito para pipelines de CI/CD",
      ],
    ],
    features: {
      description: [
        "Point your client at the proxy instead of the real downstream service.",
        "Apunta tu cliente al proxy en lugar del servicio downstream real.",
        "Aponte seu cliente para o proxy em vez do serviço downstream real.",
      ],
      list: [
        [
          "Six policies: latency, error, timeout, disconnect, truncate and corrupt",
          "Selectors combined with AND: path regex, header, query param, method and probability",
          "Docker Compose stack with Prometheus and Grafana",
          "Bootstrap and publish scripts for Windows and for Linux and macOS",
        ],
        [
          "Seis políticas: latency, error, timeout, disconnect, truncate y corrupt",
          "Selectores combinados con AND: regex de ruta, header, query param, método y probabilidad",
          "Stack de Docker Compose con Prometheus y Grafana",
          "Scripts de bootstrap y publicación para Windows y para Linux y macOS",
        ],
        [
          "Seis políticas: latency, error, timeout, disconnect, truncate e corrupt",
          "Seletores combinados com AND: regex de caminho, header, query param, método e probabilidade",
          "Stack Docker Compose com Prometheus e Grafana",
          "Scripts de bootstrap e publicação para Windows e para Linux e macOS",
        ],
      ],
    },
    challenges: {
      description: [
        "Existing chaos tools need Kubernetes, operators or cluster access, which is too much for simple HTTP tests.",
        "Las herramientas de caos existentes exigen Kubernetes, operadores o acceso al clúster, demasiado para pruebas HTTP simples.",
        "As ferramentas de caos existentes exigem Kubernetes, operadores ou acesso ao cluster, demais para testes HTTP simples.",
      ],
      list: [
        [
          "Run in any container, VM, CI job or laptop with no infrastructure dependency",
          "Keep chaos policies versioned in Git",
          "Known limitation: WebSocket upgrades pass through, but latency and corrupt do not apply per message inside an open connection",
        ],
        [
          "Ejecutarse en cualquier contenedor, VM, job de CI o laptop sin dependencias de infraestructura",
          "Mantener las políticas de caos versionadas en Git",
          "Limitación conocida: los upgrades a WebSocket pasan sin cambios, pero latency y corrupt no se aplican por mensaje dentro de una conexión abierta",
        ],
        [
          "Rodar em qualquer container, VM, job de CI ou notebook sem dependência de infraestrutura",
          "Manter as políticas de caos versionadas no Git",
          "Limitação conhecida: upgrades para WebSocket passam sem alteração, mas latency e corrupt não são aplicados por mensagem dentro de uma conexão aberta",
        ],
      ],
    },
  },
  {
    slug: "react-debug-machine",
    repo: "React-Debug-Machine",
    repoAliases: ["React-TimeMachine"], // former repository name, still used by the existing "React Time Machine" document
    name: "React Debug Machine",
    projectType: "web-app",
    skills: ["*React", "*TypeScript", "pnpm", "npm"],
    short: [
      "Runtime debugger for React that records state changes, DOM mutations and network requests, then replays them deterministically.",
      "Depurador en tiempo de ejecución para React que registra cambios de estado, mutaciones del DOM y solicitudes de red, y luego los reproduce de forma determinista.",
      "Debugger de runtime para React que registra mudanças de estado, mutações do DOM e requisições de rede, e depois as reproduz de forma determinística.",
    ],
    highlights: [
      [
        "Drop-in devtools panel with record and replay",
        "Published on npm under @henriquecosta",
        "Recorder and player packages for custom debug UIs",
      ],
      [
        "Panel de devtools listo para usar con grabar y reproducir",
        "Publicado en npm bajo @henriquecosta",
        "Paquetes recorder y player para interfaces de depuración propias",
      ],
      [
        "Painel de devtools pronto para uso com gravar e reproduzir",
        "Publicado no npm sob @henriquecosta",
        "Pacotes recorder e player para interfaces de debug próprias",
      ],
    ],
    features: {
      description: [
        "A pnpm workspace of small packages, published on npm.",
        "Un workspace de pnpm con paquetes pequeños, publicado en npm.",
        "Um workspace pnpm com pacotes pequenos, publicado no npm.",
      ],
      list: [
        [
          "Capture agent for Fiber, DOM and network, including XHR",
          "Deterministic replay engine",
          "@henriquecosta/react-debugmachine: one entry point with Recorder and Player",
          "@henriquecosta/react-debugmachine-devtools: a floating record and replay panel",
        ],
        [
          "Agente de captura para Fiber, DOM y red, incluido XHR",
          "Motor de reproducción determinista",
          "@henriquecosta/react-debugmachine: un único punto de entrada con Recorder y Player",
          "@henriquecosta/react-debugmachine-devtools: un panel flotante de grabación y reproducción",
        ],
        [
          "Agente de captura para Fiber, DOM e rede, incluindo XHR",
          "Motor de reprodução determinístico",
          "@henriquecosta/react-debugmachine: um único ponto de entrada com Recorder e Player",
          "@henriquecosta/react-debugmachine-devtools: um painel flutuante de gravação e reprodução",
        ],
      ],
    },
    challenges: {
      description: [
        "A replay is only useful if it reproduces what was recorded.",
        "Una reproducción solo sirve si reproduce lo que se grabó.",
        "Uma reprodução só é útil se reproduzir o que foi gravado.",
      ],
      list: [
        [
          "Replay deterministically what was captured from Fiber, DOM and network",
          "Split the code into packages: shared, recorder, player, wrapper and devtools",
          "Dogfood the recorder in two demo apps, one minimal and one mock chat app with streaming-style replies",
        ],
        [
          "Reproducir de forma determinista lo capturado de Fiber, DOM y red",
          "Dividir el código en paquetes: shared, recorder, player, wrapper y devtools",
          "Probar el recorder en dos apps de demostración, una mínima y otra de chat simulado con respuestas en streaming",
        ],
        [
          "Reproduzir de forma determinística o que foi capturado de Fiber, DOM e rede",
          "Dividir o código em pacotes: shared, recorder, player, wrapper e devtools",
          "Usar o recorder em dois apps de demonstração, um mínimo e outro de chat simulado com respostas em streaming",
        ],
      ],
    },
  },
  {
    slug: "lora-design-system",
    repo: "Lora_DS",
    name: "Lora Design System",
    projectType: "web-app",
    skills: ["*React", "*TypeScript", "Next.js", "React Aria", "CSS Modules", "Storybook"],
    short: [
      "Accessible design system built with Next.js, CSS Modules and React Aria Components, with 48+ production-ready components.",
      "Sistema de diseño accesible construido con Next.js, CSS Modules y React Aria Components, con más de 48 componentes listos para producción.",
      "Design system acessível construído com Next.js, CSS Modules e React Aria Components, com mais de 48 componentes prontos para produção.",
    ],
    highlights: [
      [
        "48+ components",
        "Accessible by construction with React Aria",
        "Dark and light themes, tree-shakeable",
      ],
      [
        "Más de 48 componentes",
        "Accesible por construcción con React Aria",
        "Temas oscuro y claro, con tree-shaking",
      ],
      [
        "Mais de 48 componentes",
        "Acessível por construção com React Aria",
        "Temas escuro e claro, com tree-shaking",
      ],
    ],
    features: {
      description: [
        "Published on npm as lora-ds.",
        "Publicado en npm como lora-ds.",
        "Publicado no npm como lora-ds.",
      ],
      list: [
        [
          "Automatic dark and light themes based on user preference",
          "Import only the components you use",
          "Full TypeScript types",
          "Interactive documentation in Storybook",
        ],
        [
          "Temas oscuro y claro automáticos según la preferencia del usuario",
          "Importa solo los componentes que usas",
          "Tipos completos de TypeScript",
          "Documentación interactiva en Storybook",
        ],
        [
          "Temas escuro e claro automáticos conforme a preferência do usuário",
          "Importe só os componentes que você usa",
          "Tipagem completa em TypeScript",
          "Documentação interativa no Storybook",
        ],
      ],
    },
    challenges: {
      description: [
        "A design system has to be accessible and cheap to adopt.",
        "Un sistema de diseño debe ser accesible y barato de adoptar.",
        "Um design system precisa ser acessível e barato de adotar.",
      ],
      list: [
        [
          "Reach WCAG compliance through React Aria Components",
          "Scope styles with CSS Modules so they do not conflict with the host app",
          "Keep the package tree-shakeable",
        ],
        [
          "Alcanzar el cumplimiento de WCAG mediante React Aria Components",
          "Acotar los estilos con CSS Modules para que no entren en conflicto con la app anfitriona",
          "Mantener el paquete compatible con tree-shaking",
        ],
        [
          "Atingir conformidade com a WCAG por meio do React Aria Components",
          "Escopar os estilos com CSS Modules para não conflitar com o app hospedeiro",
          "Manter o pacote compatível com tree-shaking",
        ],
      ],
    },
  },
  {
    slug: "lora-charts",
    repo: "Lora-Charts",
    name: "Lora Charts",
    projectType: "web-app",
    status: "ongoing",
    skills: ["*Angular", "*D3.js", "*TypeScript", "Storybook"],
    short: [
      "Interactive chart library for Angular built on D3, with glass-morphism designs and smooth animations.",
      "Biblioteca de gráficos interactivos para Angular construida sobre D3, con diseños glass-morphism y animaciones fluidas.",
      "Biblioteca de gráficos interativos para Angular construída sobre o D3, com design glass-morphism e animações suaves.",
    ],
    highlights: [
      [
        "10+ chart types",
        "Glass-morphism design with smooth animations",
        "Tooltips, zoom and themes through CSS variables",
      ],
      [
        "Más de 10 tipos de gráficos",
        "Diseño glass-morphism con animaciones fluidas",
        "Tooltips, zoom y temas mediante variables CSS",
      ],
      [
        "Mais de 10 tipos de gráficos",
        "Design glass-morphism com animações suaves",
        "Tooltips, zoom e temas por variáveis CSS",
      ],
    ],
    features: {
      description: [
        "Version 0.0.2, built with Angular 21 and D3.js 7.",
        "Versión 0.0.2, construida con Angular 21 y D3.js 7.",
        "Versão 0.0.2, construída com Angular 21 e D3.js 7.",
      ],
      list: [
        [
          "Bar, line, area, pie, scatter, heatmap, treemap, gauge and wordcloud charts",
          "Standalone Angular components with typed inputs",
          "Responsive layout",
          "Interactive documentation in Storybook",
        ],
        [
          "Gráficos de barras, líneas, áreas, circular, dispersión, mapa de calor, treemap, indicador y nube de palabras",
          "Componentes standalone de Angular con entradas tipadas",
          "Diseño responsivo",
          "Documentación interactiva en Storybook",
        ],
        [
          "Gráficos de barras, linhas, área, pizza, dispersão, mapa de calor, treemap, medidor e nuvem de palavras",
          "Componentes standalone do Angular com entradas tipadas",
          "Layout responsivo",
          "Documentação interativa no Storybook",
        ],
      ],
    },
    challenges: {
      description: [
        "D3 manipulates the DOM on its own, so it has to fit Angular's component model.",
        "D3 manipula el DOM por su cuenta, por lo que debe encajar en el modelo de componentes de Angular.",
        "O D3 manipula o DOM por conta própria, então precisa se encaixar no modelo de componentes do Angular.",
      ],
      list: [
        [
          "Wrap D3 charts in Angular standalone components",
          "Keep charts responsive across screen sizes",
          "Theme every chart through CSS variables",
        ],
        [
          "Envolver los gráficos de D3 en componentes standalone de Angular",
          "Mantener los gráficos responsivos en distintos tamaños de pantalla",
          "Aplicar temas a cada gráfico mediante variables CSS",
        ],
        [
          "Encapsular os gráficos do D3 em componentes standalone do Angular",
          "Manter os gráficos responsivos em diferentes tamanhos de tela",
          "Aplicar temas a cada gráfico por variáveis CSS",
        ],
      ],
    },
  },
  {
    slug: "notebooklm-ts-api",
    repo: "notebooklm-ts-api",
    name: "notebooklm-ts-api",
    projectType: "api",
    status: "ongoing",
    skills: ["*TypeScript", "*Node.js", "Express", "Jest", "GitHub Actions", "Playwright"],
    short: [
      "Unofficial Node.js and TypeScript wrapper for NotebookLM, with a client library and a self-hosted REST API. Under development.",
      "Wrapper no oficial de Node.js y TypeScript para NotebookLM, con una biblioteca cliente y una API REST autoalojada. En desarrollo.",
      "Wrapper não oficial em Node.js e TypeScript para o NotebookLM, com uma biblioteca cliente e uma API REST auto-hospedada. Em desenvolvimento.",
    ],
    highlights: [
      [
        "Client library and self-hosted REST API",
        "Notebooks, sources, artifacts and chat",
        "132 unit tests with Jest",
      ],
      [
        "Biblioteca cliente y API REST autoalojada",
        "Cuadernos, fuentes, artefactos y chat",
        "132 pruebas unitarias con Jest",
      ],
      [
        "Biblioteca cliente e API REST auto-hospedada",
        "Notebooks, fontes, artefatos e chat",
        "132 testes unitários com Jest",
      ],
    ],
    features: {
      description: [
        "The same client powers a library and an Express REST API.",
        "El mismo cliente impulsa una biblioteca y una API REST con Express.",
        "O mesmo cliente alimenta uma biblioteca e uma API REST com Express.",
      ],
      list: [
        [
          "Notebooks: list, create, get, rename, delete, describe and share",
          "Sources: add URLs, pasted text and Google Drive files",
          "Artifacts: audio overviews, videos, reports, quizzes, flashcards, infographics, slide decks, data tables and mind maps",
          "Chat with streaming response parsing and conversation history",
        ],
        [
          "Cuadernos: listar, crear, obtener, renombrar, eliminar, describir y compartir",
          "Fuentes: agregar URLs, texto pegado y archivos de Google Drive",
          "Artefactos: resúmenes de audio, videos, informes, cuestionarios, flashcards, infografías, presentaciones, tablas de datos y mapas mentales",
          "Chat con análisis de respuestas en streaming e historial de conversación",
        ],
        [
          "Notebooks: listar, criar, obter, renomear, excluir, descrever e compartilhar",
          "Fontes: adicionar URLs, texto colado e arquivos do Google Drive",
          "Artefatos: resumos em áudio, vídeos, relatórios, quizzes, flashcards, infográficos, apresentações, tabelas de dados e mapas mentais",
          "Chat com leitura de respostas em streaming e histórico de conversa",
        ],
      ],
    },
    challenges: {
      description: [
        "The project depends on an interface Google does not document.",
        "El proyecto depende de una interfaz que Google no documenta.",
        "O projeto depende de uma interface que o Google não documenta.",
      ],
      list: [
        [
          "It uses undocumented Google RPC endpoints, so it can break without notice",
          "Cookie-based auth reads a Playwright storage_state.json or an environment variable, and refreshes the session when it expires",
          "CI runs lint, type-check, tests and coverage with GitHub Actions",
        ],
        [
          "Usa endpoints RPC de Google no documentados, por lo que puede dejar de funcionar sin aviso",
          "La autenticación por cookies lee un storage_state.json de Playwright o una variable de entorno, y renueva la sesión al expirar",
          "El CI ejecuta lint, type-check, pruebas y cobertura con GitHub Actions",
        ],
        [
          "Usa endpoints RPC do Google não documentados, então pode quebrar sem aviso",
          "A autenticação por cookies lê um storage_state.json do Playwright ou uma variável de ambiente, e renova a sessão quando ela expira",
          "O CI roda lint, type-check, testes e cobertura com GitHub Actions",
        ],
      ],
    },
  },
  {
    slug: "restaurantto-web",
    repo: "Restaurantto-Web",
    name: "Restaurantto Web",
    projectType: "web-app",
    skills: ["*Angular", "*TypeScript", "Tailwind CSS", "RxJS", "Axios"],
    demo: "https://restaurantto-pdv.vercel.app/",
    short: [
      "Web front end of Restaurantto, a multiplatform point-of-sale system to manage restaurants and snack bars.",
      "Front end web de Restaurantto, un sistema de punto de venta multiplataforma para gestionar restaurantes y cafeterías.",
      "Front-end web do Restaurantto, um sistema de PDV multiplataforma para gerenciar restaurantes e lanchonetes.",
    ],
    highlights: [
      [
        "Angular 19 with Tailwind CSS and RxJS",
        "Reusable components and Angular Router",
        "Responsive and accessible",
      ],
      [
        "Angular 19 con Tailwind CSS y RxJS",
        "Componentes reutilizables y Angular Router",
        "Responsivo y accesible",
      ],
      [
        "Angular 19 com Tailwind CSS e RxJS",
        "Componentes reutilizáveis e Angular Router",
        "Responsivo e acessível",
      ],
    ],
    features: {
      description: [
        "Built to automate processes in restaurants and increase the productivity of everyone involved.",
        "Creado para automatizar procesos en restaurantes y aumentar la productividad de todos los involucrados.",
        "Criado para automatizar processos em restaurantes e aumentar a produtividade de todos os envolvidos.",
      ],
      list: [
        [
          "Reusable components for flexible page building",
          "Angular Router for route management",
          "Clean architecture applied to Angular",
          "Information separated between actors and their responsibilities",
        ],
        [
          "Componentes reutilizables para construir páginas con flexibilidad",
          "Angular Router para la gestión de rutas",
          "Clean architecture aplicada a Angular",
          "Información separada entre los actores y sus responsabilidades",
        ],
        [
          "Componentes reutilizáveis para montar páginas com flexibilidade",
          "Angular Router para o gerenciamento de rotas",
          "Clean architecture aplicada ao Angular",
          "Informações separadas entre os atores e suas responsabilidades",
        ],
      ],
    },
    challenges: {
      description: [
        "One front end serves several roles in a restaurant, on different devices.",
        "Un solo front end atiende varios roles de un restaurante, en distintos dispositivos.",
        "Um único front-end atende vários papéis de um restaurante, em dispositivos diferentes.",
      ],
      list: [
        [
          "Separate information by actor so each role sees only its own data",
          "Apply clean architecture to an Angular codebase",
          "Planned and not done yet: PWA support and Cypress tests",
        ],
        [
          "Separar la información por actor para que cada rol vea solo sus datos",
          "Aplicar clean architecture a una base de código Angular",
          "Planificado y aún no hecho: soporte PWA y pruebas con Cypress",
        ],
        [
          "Separar as informações por ator para que cada papel veja só seus dados",
          "Aplicar clean architecture a uma base de código Angular",
          "Planejado e ainda não feito: suporte a PWA e testes com Cypress",
        ],
      ],
    },
  },
];

export const repoUrl = (repo) => `${OWNER}/${repo}`;
export { SECTION_TITLES, VIEW_CODE_TEXT };
