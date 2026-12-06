/**
 * Interactive Terminal Command Engine
 * Supports bilingual PT-BR / EN output, profile inspection, canvas mode switching, and language toggling.
 */

import { PROFILE, PILLARS, TECHNOLOGIES, PROJECTS } from './data.js';

export const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'pillars',
  'stack',
  'projects',
  'project',
  'mode',
  'lang',
  'contact',
  'status',
  'clear',
];

export function executeCommand(rawInput, context = {}) {
  const lang = context.lang === 'en' ? 'en' : 'pt';
  const trimmed = String(rawInput || '').trim();
  if (!trimmed) {
    return { lines: [], action: null };
  }

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const arg = parts.slice(1).join(' ').trim();

  if (cmd === 'clear') {
    return { lines: [], action: { type: 'clear' } };
  }

  if (cmd === 'help') {
    return {
      action: null,
      lines:
        lang === 'pt'
          ? [
              'Comandos disponíveis:',
              '  whoami                  → Perfil e resumo de Higor Padilha',
              '  pillars                 → Lista os 4 pilares de engenharia',
              '  stack                   → Lista todas as 18 tecnologias core',
              '  projects                → Lista os 6 projetos em destaque no GitHub',
              '  project <nome>          → Detalhes arquiteturais de um projeto',
              '  mode <fullstack|backend|cloud> → Alterna o modo do canvas 3D',
              '  lang <pt|en>            → Alterna idioma entre PT-BR e EN',
              '  contact                 → Links de GitHub, LinkedIn e e-mail',
              '  status                  → Telemetria da sessão e ambiente',
              '  clear                   → Limpa o terminal',
            ]
          : [
              'Available commands:',
              '  whoami                  → Higor Padilha profile summary',
              '  pillars                 → List all 4 engineering pillars',
              '  stack                   → List all 18 core technologies',
              '  projects                → List all 6 featured GitHub projects',
              '  project <name>          → Architectural details for a project',
              '  mode <fullstack|backend|cloud> → Switch 3D isometric canvas mode',
              '  lang <pt|en>            → Switch language between PT-BR and EN',
              '  contact                 → GitHub, LinkedIn & email links',
              '  status                  → Session & runtime telemetry',
              '  clear                   → Clear terminal output',
            ],
    };
  }

  if (cmd === 'whoami') {
    return {
      action: null,
      lines: [
        `${PROFILE.name} (@${PROFILE.handle})`,
        `${PROFILE.role[lang]} · ${PROFILE.location[lang]}`,
        PROFILE.bio[lang],
        `GitHub: ${PROFILE.links.github} (${PROFILE.stats.publicRepos} public repos)`,
      ],
    };
  }

  if (cmd === 'pillars') {
    return {
      action: null,
      lines: PILLARS.map(
        (p) => `[${p.index}] ${p.title[lang]} — ${p.description[lang]}`
      ),
    };
  }

  if (cmd === 'stack') {
    const languages = TECHNOLOGIES.filter((t) => t.group === 'languages')
      .map((t) => t.name)
      .join(', ');
    const cloud = TECHNOLOGIES.filter((t) => t.group === 'cloud')
      .map((t) => t.name)
      .join(', ');
    return {
      action: null,
      lines:
        lang === 'pt'
          ? [
              `Core Stack (${TECHNOLOGIES.length} tecnologias):`,
              `  Linguagens & Frameworks (10): ${languages}`,
              `  Dados, Cloud & DevOps (8):    ${cloud}`,
            ]
          : [
              `Core Stack (${TECHNOLOGIES.length} technologies):`,
              `  Languages & Frameworks (10): ${languages}`,
              `  Data, Cloud & DevOps (8):    ${cloud}`,
            ],
    };
  }

  if (cmd === 'projects') {
    return {
      action: null,
      lines: PROJECTS.map(
        (p, idx) => `0${idx + 1}. ${p.name} [${p.stack.join(' · ')}] → ${p.url}`
      ),
    };
  }

  if (cmd === 'project') {
    if (!arg) {
      return {
        action: null,
        lines: [
          lang === 'pt'
            ? 'Uso: project <nome> (ex: project Projeto-CI-CD)'
            : 'Usage: project <name> (e.g. project Projeto-CI-CD)',
        ],
      };
    }
    const found = PROJECTS.find((p) =>
      p.name.toLowerCase().includes(arg.toLowerCase())
    );
    if (!found) {
      return {
        action: null,
        lines: [
          lang === 'pt'
            ? `Projeto "${arg}" não encontrado. Digite "projects" para ver os 6 repositórios.`
            : `Project "${arg}" not found. Type "projects" to view all 6 repositories.`,
        ],
      };
    }
    return {
      action: null,
      lines: [
        `${found.name} (${found.language})`,
        found.summary[lang],
        `Stack: ${found.stack.join(', ')}`,
        `Repo:  ${found.url}`,
      ],
    };
  }

  if (cmd === 'mode') {
    const normalized = arg.toLowerCase();
    const map = {
      fullstack: 'fullstack',
      'full-stack': 'fullstack',
      'full stack': 'fullstack',
      backend: 'backend',
      cloud: 'cloud-ai',
      'cloud-ai': 'cloud-ai',
      ai: 'cloud-ai',
    };
    const targetMode = map[normalized];
    if (!targetMode) {
      return {
        action: null,
        lines: [
          lang === 'pt'
            ? 'Modos válidos: fullstack | backend | cloud'
            : 'Valid modes: fullstack | backend | cloud',
        ],
      };
    }
    return {
      action: { type: 'mode', value: targetMode },
      lines: [
        lang === 'pt'
          ? `Canvas 3D alternado para modo: ${targetMode.toUpperCase()}`
          : `3D Canvas switched to mode: ${targetMode.toUpperCase()}`,
      ],
    };
  }

  if (cmd === 'lang') {
    const normalized = arg.toLowerCase();
    const nextLang = normalized.startsWith('en')
      ? 'en'
      : normalized.startsWith('pt')
        ? 'pt'
        : null;
    if (!nextLang) {
      return {
        action: null,
        lines: [
          lang === 'pt'
            ? 'Uso: lang pt | lang en'
            : 'Usage: lang pt | lang en',
        ],
      };
    }
    return {
      action: { type: 'lang', value: nextLang },
      lines: [
        nextLang === 'pt'
          ? 'Idioma alterado para Português (PT-BR).'
          : 'Language switched to English (EN).',
      ],
    };
  }

  if (cmd === 'contact') {
    return {
      action: null,
      lines: [
        `Email:    ${PROFILE.links.email}`,
        `LinkedIn: ${PROFILE.links.linkedin}`,
        `GitHub:   ${PROFILE.links.github}`,
      ],
    };
  }

  if (cmd === 'status') {
    const activeMode = context.mode || 'fullstack';
    return {
      action: null,
      lines: [
        `theme=obsidian(#080A0F) · canvas=60fps · mode=${activeMode} · lang=${lang.toUpperCase()}`,
        `pillars=${PILLARS.length} · technologies=${TECHNOLOGIES.length} · projects=${PROJECTS.length}`,
      ],
    };
  }

  return {
    action: null,
    lines: [
      lang === 'pt'
        ? `Comando desconhecido: "${cmd}". Digite "help" para ver as opções.`
        : `Unknown command: "${cmd}". Type "help" for available options.`,
    ],
  };
}
