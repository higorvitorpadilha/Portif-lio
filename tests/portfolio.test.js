import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';
import { PILLARS, TECHNOLOGIES, PROJECTS } from '../src/data.js';
import { projectIso } from '../src/isometric.js';
import { computeTiltState } from '../src/tilt.js';
import { AVAILABLE_COMMANDS, executeCommand } from '../src/terminal.js';
import { initPortfolio } from '../src/app.js';

const htmlPath = path.resolve(process.cwd(), 'index.html');

function createDom() {
  const dom = new JSDOM(fs.readFileSync(htmlPath, 'utf8'), {
    url: 'http://localhost/',
  });
  dom.window.localStorage.setItem('hp_lang', 'pt');
  dom.window.requestAnimationFrame = () => 1;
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
});
