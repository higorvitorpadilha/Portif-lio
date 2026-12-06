import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import { describe, expect, it, vi } from 'vitest';
import { PILLARS, TECHNOLOGIES, PROJECTS } from '../src/data.js';
import { getSafeOriginY, ISO_MODES, projectIso } from '../src/isometric.js';
import { computeTiltState } from '../src/tilt.js';
import { AVAILABLE_COMMANDS, executeCommand } from '../src/terminal.js';
import { initPortfolio } from '../src/app.js';

const htmlPath = path.resolve(process.cwd(), 'index.html');

function createDom() {
  const dom = new JSDOM(fs.readFileSync(htmlPath, 'utf8'), {
    url: 'http://localhost/',
  });
  dom.window.localStorage.setItem('hp_lang', 'pt');
  dom.window.requestAnimationFrame = (callback) => {
    callback(0);
    return 1;
  };
  dom.window.cancelAnimationFrame = () => {};
  dom.window.HTMLElement.prototype.getBoundingClientRect = () => ({
    width: 200,
    height: 100,
    left: 10,
    top: 20,
  });
  return dom;
}

describe('Obsidian portfolio', () => {
  it('renders the four engineering pillars', () => {
    expect(PILLARS).toHaveLength(4);
  });

  it('contains exactly 18 core technologies', () => {
    expect(TECHNOLOGIES).toHaveLength(18);
  });

  it('contains exactly 6 featured projects', () => {
    expect(PROJECTS).toHaveLength(6);
  });

  it('performs isometric 3D projection', () => {
    const point = projectIso(1, 2, 0.5, 100, 100, 10);
    expect(point).toHaveProperty('x');
    expect(point).toHaveProperty('y');
  });

  it('keeps every mode label inside the canvas during its initial float', () => {
    const width = 640;
    const height = 365;
    const scale = Math.min(width, height) * 0.175;

    for (const mode of Object.values(ISO_MODES)) {
      const originY = getSafeOriginY(mode.nodes, height, scale);
      for (const node of mode.nodes) {
        const labelCenter = projectIso(
          node.x,
          node.y,
          node.z + node.h + 0.415 + 0.14,
          width / 2,
          originY,
          scale,
          -1,
          -1
        );
        expect(labelCenter.y - 21).toBeGreaterThanOrEqual(12);
      }
    }
  });

  it('calculates 3D tilt and specular coordinates', () => {
    const state = computeTiltState(150, 50, { width: 200, height: 100, left: 10, top: 20 });
    expect(state.rotateX).toBeGreaterThan(0);
    expect(state.rotateY).toBeGreaterThan(0);
  });

  it('exposes interactive terminal commands', () => {
    for (const command of ['help', 'whoami', 'pillars', 'stack', 'projects', 'project', 'mode', 'lang', 'contact', 'status', 'clear']) {
      expect(AVAILABLE_COMMANDS).toContain(command);
    }
    expect(executeCommand('pillars').lines).toHaveLength(4);
    expect(executeCommand('stack').lines.join(' ')).toContain('18');
    expect(executeCommand('projects').lines).toHaveLength(6);
    expect(executeCommand('lang en').action).toEqual({ type: 'lang', value: 'en' });
  });

  it('renders data and toggles PT-BR/EN in the DOM', () => {
    const dom = createDom();
    initPortfolio(dom.window.document, { initialLang: 'pt', skipCanvas: true });

    expect(dom.window.document.querySelectorAll('.pillar-card')).toHaveLength(4);
    expect(dom.window.document.querySelectorAll('.stack-tile')).toHaveLength(18);
    expect(dom.window.document.querySelectorAll('.project-card')).toHaveLength(6);

    dom.window.document.querySelector('[data-lang-btn="en"]').click();
    expect(dom.window.document.documentElement.lang).toBe('en');
    expect(dom.window.document.querySelector('[data-lang-btn="en"]').getAttribute('aria-pressed')).toBe('true');
  });

  it('keeps all navigation links in a keyboard-focusable horizontal scroll region', () => {
    const dom = createDom();
    const linksRegion = dom.window.document.querySelector('.pill-links');
    initPortfolio(dom.window.document, { initialLang: 'pt', skipCanvas: true });
    expect(linksRegion.getAttribute('tabindex')).toBe('0');
    expect(linksRegion.querySelectorAll('a')).toHaveLength(6);

    const styles = fs.readFileSync(path.resolve(process.cwd(), 'styles.css'), 'utf8');
    expect(styles).toMatch(/\.pill-links\s*\{[^}]*overflow-x:\s*auto/s);
    expect(styles).toMatch(/\.pill-link\s*\{[^}]*flex:\s*0 0 auto/s);
    expect(styles).toMatch(/\.lang-btn\s*\{[^}]*white-space:\s*nowrap/s);

    const lastLink = linksRegion.querySelector('a:last-child');
    const scrollBy = vi.fn();
    linksRegion.scrollBy = scrollBy;
    linksRegion.getBoundingClientRect = () => ({ left: 0, right: 150 });
    lastLink.getBoundingClientRect = () => ({ left: 100, right: 170 });
    lastLink.dispatchEvent(new dom.window.FocusEvent('focusin', { bubbles: true }));
    expect(scrollBy).toHaveBeenCalledWith({ left: 28, behavior: 'smooth' });
  });

  it('configures browser referrer metadata and deployment security headers', () => {
    const dom = createDom();
    const referrer = dom.window.document.querySelector('meta[name="referrer"]');
    expect(referrer.getAttribute('content')).toBe('strict-origin-when-cross-origin');

    const config = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'vercel.json'), 'utf8'));
    const headers = config.headers.find((entry) => entry.source === '/(.*)').headers;
    const values = Object.fromEntries(headers.map(({ key, value }) => [key, value]));
    expect(values['X-Content-Type-Options']).toBe('nosniff');
    expect(values['X-Frame-Options']).toBe('DENY');
    expect(values['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
    expect(values['Permissions-Policy']).toContain('camera=()');
    expect(values['Permissions-Policy']).toContain('microphone=()');
    expect(values['Permissions-Policy']).toContain('geolocation=()');
    expect(values['Content-Security-Policy']).toContain("default-src 'self'");
    expect(values['Content-Security-Policy']).toContain('https://fonts.googleapis.com');
    expect(values['Content-Security-Policy']).toContain('https://fonts.gstatic.com');
    expect(values['Content-Security-Policy']).toContain('https://avatars.githubusercontent.com');
  });
});
