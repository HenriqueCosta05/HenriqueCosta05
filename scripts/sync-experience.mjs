#!/usr/bin/env node
// Aligns the "experience" documents with the public LinkedIn profile (read on 2026-12-13).
//
// Usage:
//   node scripts/sync-experience.mjs            # dry run, writes nothing
//   node scripts/sync-experience.mjs --apply    # writes the changes (needs SANITY_WRITE_TOKEN)
//
// What it changes:
//   - current role (Olos, 2026-01 to now): position, description (one block per bullet), achievements, technologies
//   - internship (Olos, 2024-12 to 2025-12): appends missing technologies, nothing else
//   - freelance (2024-01 to 2024-11): creates the document if it does not exist
// Nothing is deleted. Sanity keeps the revision history of every patched document.

import { createClient } from "@sanity/client";

const CURRENT_ROLE_ID = "0ceada04-9b5c-4472-bd9f-a8e9434ab346";
const INTERNSHIP_ID = "a034a7f3-68bc-448c-87ba-1e7380df080e";
const FREELANCE_ID = "experience-freelance-web-developer";
const LOCALES = ["en", "es", "pt"];

const apply = process.argv.includes("--apply");

const block = (text, key) => ({
  _type: "block",
  _key: key,
  style: "normal",
  markDefs: [],
  children: [{ _type: "span", _key: `${key}-s`, marks: [], text }],
});

const blocksOf = (texts, prefix) => texts.map((text, i) => block(text, `${prefix}${i}`));
const perLocale = (byLocale, map = (v) => v) => Object.fromEntries(LOCALES.map((l) => [l, map(byLocale[l], l)]));

// ---------------------------------------------------------------- current role
const currentRole = {
  position: { en: "Frontend & Mobile Developer", es: "Desarrollador Frontend y Mobile", pt: "Desenvolvedor Frontend e Mobile" },
  description: {
    en: [
      "Currently, my main focus is significantly increasing user productivity by building a modern desktop platform. I utilize Tauri v2 and Rust to engineer this solution from the ground up, deliberately replacing manual workflows and legacy systems with a highly performant tool.",
      "Mobile and web development: ship features with React Native, Expo, React, Next.js and TypeScript, focused on reliable, performant and scalable apps.",
      "Component architecture: build reusable components on top of the internal design system (Material UI, Styled Components, Storybook), reducing code duplication across modules.",
      "APIs and integration: implement the REST and GraphQL API layer, with error handling, caching and internationalization (i18n/l10n).",
      "Quality and automated testing: maintain Jest and Playwright test suites running in CI/CD pipelines (GitHub Actions).",
      "Efficiency: fix production defects, refactor legacy code and automate manual processes, improving application usage efficiency by up to 20%.",
      "AI-assisted development: use AI tools in the development workflow, with review and best practices, cutting delivery time by up to 50%.",
      "Collaboration: take part in code reviews and refinement sessions with product owners and designers, turning business requirements into documented technical decisions.",
    ],
    es: [
      "Actualmente, mi enfoque principal es aumentar significativamente la productividad de los usuarios mediante el desarrollo de una moderna plataforma de escritorio. Utilizo Tauri v2 y Rust para construir esta solución, con el objetivo de reemplazar flujos de trabajo manuales y sistemas heredados por una herramienta de alto rendimiento.",
      "Desarrollo mobile y web: entrego funcionalidades con React Native, Expo, React, Next.js y TypeScript, enfocado en aplicaciones confiables, de alto rendimiento y escalables.",
      "Arquitectura de componentes: construyo componentes reutilizables sobre el design system interno (Material UI, Styled Components, Storybook), reduciendo la duplicación de código entre módulos.",
      "APIs e integración: implemento la capa de APIs REST y GraphQL, con manejo de errores, caché e internacionalización (i18n/l10n).",
      "Calidad y pruebas automatizadas: mantengo las suites de pruebas con Jest y Playwright que se ejecutan en pipelines de CI/CD (GitHub Actions).",
      "Eficiencia: corrijo defectos en producción, refactorizo código heredado y automatizo procesos manuales, mejorando hasta un 20% la eficiencia de uso de las aplicaciones.",
      "Desarrollo asistido por IA: uso herramientas de IA en el flujo de desarrollo, con revisión y buenas prácticas, reduciendo hasta un 50% el tiempo de entrega.",
      "Colaboración: participo en revisiones de código y sesiones de refinamiento con product owners y diseñadores, convirtiendo requisitos de negocio en decisiones técnicas documentadas.",
    ],
    pt: [
      "Atualmente, meu foco principal é o aumento da produtividade dos usuários através do desenvolvimento de uma plataforma desktop moderna. Utilizo Tauri v2 e Rust para construir essa solução do zero, com o objetivo de substituir mecanismos manuais e sistemas legados por uma ferramenta altamente performática.",
      "Desenvolvimento mobile e web: entrego funcionalidades com React Native, Expo, React, Next.js e TypeScript, com foco em aplicações confiáveis, performáticas e escaláveis.",
      "Arquitetura de componentes: construo componentes reutilizáveis sobre o design system interno (Material UI, Styled Components, Storybook), reduzindo a duplicação de código entre módulos.",
      "APIs e integração: implemento a camada de APIs REST e GraphQL, com tratamento de erros, cache e internacionalização (i18n/l10n).",
      "Qualidade e testes automatizados: mantenho as suítes de testes com Jest e Playwright executadas em pipelines de CI/CD (GitHub Actions).",
      "Eficiência: corrijo defeitos em produção, refatoro código legado e automatizo processos manuais, melhorando em até 20% a eficiência de uso das aplicações.",
      "Desenvolvimento assistido por IA: uso ferramentas de IA no fluxo de desenvolvimento, com revisão e boas práticas, reduzindo em até 50% o tempo de entrega.",
      "Colaboração: participo de code reviews e sessões de refinamento com product owners e designers, transformando requisitos de negócio em decisões técnicas documentadas.",
    ],
  },
  achievements: {
    en: [
      "Improved application usage efficiency by up to 20% by fixing production defects and automating manual processes.",
      "Cut delivery time by up to 50% with AI-assisted development.",
    ],
    es: [
      "Mejoré hasta un 20% la eficiencia de uso de las aplicaciones al corregir defectos en producción y automatizar procesos manuales.",
      "Reduje hasta un 50% el tiempo de entrega con desarrollo asistido por IA.",
    ],
    pt: [
      "Melhorei em até 20% a eficiência de uso das aplicações ao corrigir defeitos em produção e automatizar processos manuais.",
      "Reduzi em até 50% o tempo de entrega com desenvolvimento assistido por IA.",
    ],
  },
  technologies: [
    "React Native", "Expo", "React.js", "Next.js", "TypeScript", "JavaScript", "Node.js", "GraphQL", "REST APIs",
    "Material UI", "Styled Components", "Storybook", "Jest", "Playwright", "GitHub Actions", "CI/CD", "AWS", "Tauri",
  ],
};

// ------------------------------------------------------------------ internship
const internshipExtraTechnologies = ["REST APIs", "Git", "GitHub", "CI/CD", "npm", "Internationalization (i18n)", "Design Systems"];

// -------------------------------------------------------------------- freelance
const freelance = {
  _id: FREELANCE_ID,
  _type: "experience",
  company: { en: "Freelance", es: "Freelance", pt: "Freelance" },
  slug: { _type: "slug", current: "freelance-web-developer" },
  position: { en: "Freelance Web Developer", es: "Desarrollador Web Freelance", pt: "Desenvolvedor Web Freelancer" },
  employmentType: { en: "Freelance", es: "Freelance", pt: "Freelancer" },
  // LinkedIn gives only the month, so the first and last day of the month are used.
  startDate: "2024-01-01",
  endDate: "2024-11-30",
  description: {
    en: blocksOf([
      "Designed and built projects from simple landing pages to robust, comprehensive systems, using React.js (React Router, TanStack Query, Redux), Next.js and Angular.",
      "Delivered attractive, responsive interfaces with CSS frameworks and preprocessors: Tailwind CSS, Bootstrap, SCSS, Sass, Less and Material UI.",
      "Integrated front-end and back-end systems so both sides communicate in a seamless and functional way.",
      "Led the development of APIs following clean architecture and microservices patterns, using Java Spring and NestJS.",
    ], "fl-en-"),
    es: blocksOf([
      "Diseñé y construí proyectos desde simples landing pages hasta sistemas robustos y completos, con React.js (React Router, TanStack Query, Redux), Next.js y Angular.",
      "Entregué interfaces atractivas y responsivas con frameworks y preprocesadores de CSS: Tailwind CSS, Bootstrap, SCSS, Sass, Less y Material UI.",
      "Integré sistemas de front-end y back-end para que ambos lados se comuniquen de forma fluida y funcional.",
      "Lideré el desarrollo de APIs siguiendo patrones de clean architecture y microservicios, con Java Spring y NestJS.",
    ], "fl-es-"),
    pt: blocksOf([
      "Projetei e construí projetos de simples landing pages a sistemas robustos e completos, com React.js (React Router, TanStack Query, Redux), Next.js e Angular.",
      "Entreguei interfaces atraentes e responsivas com frameworks e pré-processadores de CSS: Tailwind CSS, Bootstrap, SCSS, Sass, Less e Material UI.",
      "Integrei sistemas de front-end e back-end para que os dois lados se comuniquem de forma fluida e funcional.",
      "Liderei o desenvolvimento de APIs seguindo padrões de clean architecture e microsserviços, com Java Spring e NestJS.",
    ], "fl-pt-"),
  },
  achievements: { en: [], es: [], pt: [] },
  technologies: perLocale({ en: 0, es: 0, pt: 0 }, () => [
    "React.js", "React Router", "TanStack Query", "Redux", "Next.js", "Angular", "Tailwind CSS", "Bootstrap",
    "Sass", "Less", "Material UI", "Java Spring", "NestJS", "Clean Architecture", "Microservices",
  ]),
  cta: {
    text: { en: "Learn more", es: "Saber más", pt: "Saber mais" },
    linkUrl: "https://www.linkedin.com/in/henriquecosta05/",
  },
  featured: false,
};

// ------------------------------------------------------------------------ main
const fail = (message) => {
  console.error(`Error: ${message}`);
  process.exit(1);
};

const main = async () => {
  const projectId = process.env.SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_PROJECT_DATASET;
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!projectId) fail("set SANITY_PROJECT_ID.");
  if (!dataset) fail("set SANITY_DATASET.");
  if (apply && !token) fail("set SANITY_WRITE_TOKEN to use --apply.");

  const client = createClient({ projectId, dataset, apiVersion: "2025-08-01", token: token || undefined, useCdn: false });

  const [current, internship, freelanceExists] = await Promise.all([
    client.fetch(`*[_id == $id][0]{_id, "position": position.en}`, { id: CURRENT_ROLE_ID }),
    client.fetch(`*[_id == $id][0]{_id, "position": position.en, technologies}`, { id: INTERNSHIP_ID }),
    client.fetch(`count(*[_type == "experience" && (_id == $id || slug.current == "freelance-web-developer")])`, { id: FREELANCE_ID }),
  ]);
  if (!current) fail(`current role document ${CURRENT_ROLE_ID} not found.`);
  if (!internship) fail(`internship document ${INTERNSHIP_ID} not found.`);

  const tx = client.transaction();

  console.log(`patch   ${CURRENT_ROLE_ID}: "${current.position}" -> "${currentRole.position.en}", ${currentRole.description.en.length} bullets, ${currentRole.technologies.length} technologies`);
  tx.patch(CURRENT_ROLE_ID, (p) =>
    p.set({
      position: currentRole.position,
      description: perLocale(currentRole.description, (texts, l) => blocksOf(texts, `li-${l}-`)),
      achievements: currentRole.achievements,
      technologies: perLocale({ en: 0, es: 0, pt: 0 }, () => currentRole.technologies),
    }),
  );

  const technologies = {};
  let added = 0;
  for (const locale of LOCALES) {
    const existing = internship.technologies?.[locale] ?? [];
    const missing = internshipExtraTechnologies.filter((t) => !existing.includes(t));
    added += missing.length;
    technologies[locale] = [...existing, ...missing];
  }
  if (added > 0) {
    console.log(`patch   ${INTERNSHIP_ID}: append ${added / LOCALES.length} technologies`);
    tx.patch(INTERNSHIP_ID, (p) => p.set({ technologies }));
  } else {
    console.log(`skip    ${INTERNSHIP_ID}: technologies already up to date`);
  }

  if (freelanceExists > 0) {
    console.log(`skip    ${FREELANCE_ID}: a freelance experience already exists`);
  } else {
    console.log(`create  ${FREELANCE_ID}: "${freelance.position.en}" (2024-01 to 2024-11)`);
    tx.createIfNotExists(freelance);
  }

  if (!apply) {
    console.log("\nDry run: nothing was written. Run again with --apply to write the changes.");
    return;
  }
  await tx.commit();
  console.log("\nDone.");
};

main().catch((error) => fail(error.message));
