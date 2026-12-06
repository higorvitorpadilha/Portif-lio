/**
 * Main Portfolio Application Controller
 * Connects data, PT-BR/EN i18n, 60fps 3D isometric canvas, metallic tilt cards, and interactive terminal.
 */

import { PROFILE, PILLARS, TECHNOLOGIES, PROJECTS } from './data.js';
import { getTranslation } from './i18n.js';
import { IsometricScene } from './isometric.js';
import { attachTiltCards } from './tilt.js';
import { executeCommand, AVAILABLE_COMMANDS } from './terminal.js';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function initPortfolio(doc = document, options = {}) {
  const state = {
    lang: options.initialLang || (typeof localStorage !== 'undefined' && localStorage.getItem('hp_lang')) || 'pt',
    canvasMode: 'fullstack',
    stackFilter: 'all',
    projectFilter: 'all',
    history: [],
    historyIndex: -1,
  };

  if (state.lang !== 'pt' && state.lang !== 'en') {
    state.lang = 'pt';
  }

  let scene = null;
  const canvas = doc.getElementById('iso-canvas');
  const fpsReadout = doc.getElementById('canvas-fps');

  if (canvas && !options.skipCanvas && typeof canvas.getContext === 'function') {
    try {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        scene = new IsometricScene(canvas, {
          initialMode: state.canvasMode,
          onFps: (fps) => {
            if (fpsReadout) fpsReadout.textContent = `${fps} FPS`;
          },
        });
        scene.start();
      }
    } catch {
      // Fallback cleanly in headless environments without 2D canvas
    }
  }

  function applyStaticTranslations() {
    const t = getTranslation(state.lang);
    doc.title = t.metaTitle;
    if (doc.documentElement) {
      doc.documentElement.lang = state.lang === 'pt' ? 'pt-BR' : 'en';
    }

    doc.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = key.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), t);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    const bioEl = doc.getElementById('hero-bio');
    if (bioEl) bioEl.textContent = PROFILE.bio[state.lang];

    const terminalInput = doc.getElementById('terminal-input');
    if (terminalInput) terminalInput.setAttribute('placeholder', t.terminal.placeholder);

    const telemetryEl = doc.getElementById('canvas-telemetry');
    if (telemetryEl) telemetryEl.textContent = t.canvas.telemetry[state.canvasMode];

    doc.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderPillars() {
    const container = doc.getElementById('pillars-grid');
    if (!container) return;

    container.innerHTML = PILLARS.map(
      (pillar) => `
      <article class="metallic-card pillar-card" data-tilt-card style="--card-accent: ${pillar.accent}">
        <div class="card-specular" aria-hidden="true"></div>
        <div class="card-inner">
          <div class="card-top-row">
            <span class="mono-index">${pillar.index}</span>
            <span class="micro-tag">${escapeHtml(pillar.tag[state.lang])}</span>
          </div>
          <h3 class="card-title">${escapeHtml(pillar.title[state.lang])}</h3>
          <p class="card-desc">${escapeHtml(pillar.description[state.lang])}</p>
          <div class="chip-row">
            ${pillar.highlights.map((h) => `<span class="tech-chip">${escapeHtml(h)}</span>`).join('')}
          </div>
        </div>
      </article>
    `
    ).join('');

    attachTiltCards(container);
  }

  function renderStack() {
    const container = doc.getElementById('stack-grid');
    if (!container) return;

    const filtered =
      state.stackFilter === 'all'
        ? TECHNOLOGIES
        : TECHNOLOGIES.filter((item) => item.group === state.stackFilter);

    container.innerHTML = filtered
      .map(
        (tech) => `
      <div class="stack-tile" data-tech-id="${escapeHtml(tech.id)}">
        <span class="stack-dot" style="background:${tech.accent}"></span>
        <div class="stack-meta">
          <span class="stack-name">${escapeHtml(tech.name)}</span>
          <span class="stack-role">${escapeHtml(tech.role[state.lang])}</span>
        </div>
      </div>
    `
      )
      .join('');

    doc.querySelectorAll('[data-stack-filter]').forEach((btn) => {
      const active = btn.getAttribute('data-stack-filter') === state.stackFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderProjects() {
    const container = doc.getElementById('projects-grid');
    if (!container) return;
    const t = getTranslation(state.lang);

    const filtered =
      state.projectFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.modes.includes(state.projectFilter));

    container.innerHTML = filtered
      .map(
        (project) => `
      <article class="metallic-card project-card" data-tilt-card data-project-id="${escapeHtml(project.id)}" style="--card-accent: ${project.accent}">
        <div class="card-specular" aria-hidden="true"></div>
        <div class="card-inner">
          <div class="card-top-row">
            <span class="micro-tag">${escapeHtml(project.badge[state.lang])}</span>
            <span class="lang-pill">${escapeHtml(project.language)}</span>
          </div>
          <h3 class="card-title">${escapeHtml(project.name)}</h3>
          <p class="card-desc">${escapeHtml(project.summary[state.lang])}</p>
          <div class="chip-row">
            ${project.stack.map((tech) => `<span class="tech-chip">${escapeHtml(tech)}</span>`).join('')}
          </div>
          <div class="card-footer">
            <a class="repo-link" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(t.projects.viewRepo)}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    attachTiltCards(container);

    doc.querySelectorAll('[data-project-filter]').forEach((btn) => {
      const active = btn.getAttribute('data-project-filter') === state.projectFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function setCanvasMode(mode) {
    state.canvasMode = mode;
    if (scene) scene.setMode(mode);

    doc.querySelectorAll('[data-canvas-mode]').forEach((btn) => {
      const active = btn.getAttribute('data-canvas-mode') === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const t = getTranslation(state.lang);
    const telemetryEl = doc.getElementById('canvas-telemetry');
    if (telemetryEl) telemetryEl.textContent = t.canvas.telemetry[mode];
  }

  function setLang(lang) {
    if (lang !== 'pt' && lang !== 'en') return;
    state.lang = lang;
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('hp_lang', lang);
      } catch {
        // Ignore storage restrictions
      }
    }
    applyStaticTranslations();
    renderPillars();
    renderStack();
    renderProjects();
  }

  // Terminal setup
  const terminalOutput = doc.getElementById('terminal-output');
  const terminalForm = doc.getElementById('terminal-form');
  const terminalInput = doc.getElementById('terminal-input');

  function appendTerminalBlock(commandText, lines) {
    if (!terminalOutput) return;
    if (commandText) {
      const cmdLine = doc.createElement('div');
      cmdLine.className = 'term-line term-cmd';
      cmdLine.innerHTML = `<span class="term-prompt">higor@obsidian:~$</span> <span>${escapeHtml(commandText)}</span>`;
      terminalOutput.appendChild(cmdLine);
    }
    lines.forEach((line) => {
      const outLine = doc.createElement('div');
      outLine.className = 'term-line term-out';
      outLine.textContent = line;
      terminalOutput.appendChild(outLine);
    });
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function runTerminalCommand(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return;
    state.history.push(trimmed);
    state.historyIndex = state.history.length;

    const result = executeCommand(trimmed, {
      lang: state.lang,
      mode: state.canvasMode,
    });

    if (result.action?.type === 'clear') {
      if (terminalOutput) terminalOutput.innerHTML = '';
      return;
    }

    appendTerminalBlock(trimmed, result.lines);

    if (result.action?.type === 'mode') {
      setCanvasMode(result.action.value);
    } else if (result.action?.type === 'lang') {
      setLang(result.action.value);
    }
  }

  if (terminalOutput) {
    const t = getTranslation(state.lang);
    appendTerminalBlock('', [t.terminal.welcome]);
  }

  if (terminalForm && terminalInput) {
    terminalForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const val = terminalInput.value;
      terminalInput.value = '';
      runTerminalCommand(val);
    });

    terminalInput.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (state.historyIndex > 0) {
          state.historyIndex -= 1;
          terminalInput.value = state.history[state.historyIndex] || '';
        }
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (state.historyIndex < state.history.length - 1) {
          state.historyIndex += 1;
          terminalInput.value = state.history[state.historyIndex] || '';
        } else {
          state.historyIndex = state.history.length;
          terminalInput.value = '';
        }
      } else if (event.key === 'Tab') {
        const current = terminalInput.value.trim().toLowerCase();
        if (!current) return;
        const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(current));
        if (match) {
          event.preventDefault();
          terminalInput.value = match;
        }
      }
    });
  }

  // Bind UI controls
  doc.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang-btn')));
  });

  doc.querySelectorAll('[data-canvas-mode]').forEach((btn) => {
    btn.addEventListener('click', () => setCanvasMode(btn.getAttribute('data-canvas-mode')));
  });

  doc.querySelectorAll('[data-stack-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.stackFilter = btn.getAttribute('data-stack-filter');
      renderStack();
    });
  });

  doc.querySelectorAll('[data-project-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.projectFilter = btn.getAttribute('data-project-filter');
      renderProjects();
    });
  });

  doc.querySelectorAll('[data-quick-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-quick-cmd');
      runTerminalCommand(cmd);
      if (terminalInput) terminalInput.focus();
    });
  });

  // Copy email button
  const copyBtn = doc.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const t = getTranslation(state.lang);
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(PROFILE.links.email);
        }
        const label = copyBtn.querySelector('[data-i18n]');
        if (label) {
          label.textContent = t.contact.copied;
          setTimeout(() => {
            label.textContent = getTranslation(state.lang).contact.copyEmail;
          }, 1800);
        }
      } catch {
        // Clipboard unavailable in restricted context
      }
    });
  }

  // Floating pill navigation active highlight on scroll
  const navLinks = Array.from(doc.querySelectorAll('.pill-link[href^="#"]'));
  const navScrollRegion = doc.querySelector('.pill-links');
  if (navScrollRegion) {
    navScrollRegion.addEventListener('focusin', (event) => {
      const focusedLink = event.target?.closest?.('.pill-link');
      if (!focusedLink) return;

      const keepFocusedLinkVisible = () => {
        const regionBounds = navScrollRegion.getBoundingClientRect();
        const linkBounds = focusedLink.getBoundingClientRect();
        const edgePadding = 8;
        if (linkBounds.left < regionBounds.left + edgePadding) {
          navScrollRegion.scrollBy({
            left: linkBounds.left - regionBounds.left - edgePadding,
            behavior: 'smooth',
          });
        } else if (linkBounds.right > regionBounds.right - edgePadding) {
          navScrollRegion.scrollBy({
            left: linkBounds.right - regionBounds.right + edgePadding,
            behavior: 'smooth',
          });
        }
      };

      const view = doc.defaultView;
      if (view && typeof view.requestAnimationFrame === 'function') {
        view.requestAnimationFrame(keepFocusedLinkVisible);
      } else {
        keepFocusedLinkVisible();
      }
    });
  }

  if (typeof IntersectionObserver !== 'undefined' && navLinks.length > 0) {
    const sections = navLinks
      .map((link) => doc.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Initial render
  applyStaticTranslations();
  renderPillars();
  renderStack();
  renderProjects();
  setCanvasMode(state.canvasMode);

  return {
    state,
    setLang,
    setCanvasMode,
    runTerminalCommand,
    destroy: () => {
      if (scene) scene.stop();
    },
  };
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initPortfolio(document));
  } else {
    initPortfolio(document);
  }
}
