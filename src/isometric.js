/**
 * 60fps 3D Isometric Architecture Canvas Engine
 * Supports three live architectural modes: Full Stack, Backend, and Cloud & AI.
 */

export const ISO_MODES = {
  fullstack: {
    id: 'fullstack',
    accent: '#38BDF8',
    secondary: '#10B981',
    nodes: [
      { id: 'client', label: 'React / Flutter', sub: 'Client UI', x: -1.6, y: -1.1, z: 1.15, w: 1.05, d: 0.72, h: 0.24, color: '#38BDF8' },
      { id: 'gateway', label: 'Node.js / TS', sub: 'API Gateway', x: 0.0, y: -0.45, z: 0.72, w: 1.1, d: 0.76, h: 0.28, color: '#22D3EE' },
      { id: 'auth', label: 'C# / .NET', sub: 'Auth & QA', x: -1.35, y: 0.95, z: 0.35, w: 1.0, d: 0.72, h: 0.26, color: '#0EA5E9' },
      { id: 'services', label: 'FastAPI / Spring', sub: 'Core Services', x: 1.45, y: -0.15, z: 0.45, w: 1.12, d: 0.76, h: 0.28, color: '#10B981' },
      { id: 'storage', label: 'PostgreSQL / Firebase', sub: 'Persistence', x: 0.35, y: 1.35, z: 0.0, w: 1.25, d: 0.8, h: 0.32, color: '#34D399' },
    ],
    edges: [
      ['client', 'gateway'],
      ['gateway', 'auth'],
      ['gateway', 'services'],
      ['auth', 'storage'],
      ['services', 'storage'],
    ],
  },
  backend: {
    id: 'backend',
    accent: '#10B981',
    secondary: '#38BDF8',
    nodes: [
      { id: 'rest', label: 'FastAPI / Flask', sub: 'REST Contracts', x: -1.5, y: -1.0, z: 1.1, w: 1.1, d: 0.74, h: 0.26, color: '#10B981' },
      { id: 'spring', label: 'Java / Spring Boot', sub: 'Domain Layer', x: 1.35, y: -0.95, z: 0.95, w: 1.15, d: 0.74, h: 0.26, color: '#34D399' },
      { id: 'validation', label: 'C# / .NET', sub: 'Integration Tests', x: -0.1, y: 0.0, z: 0.58, w: 1.15, d: 0.78, h: 0.28, color: '#38BDF8' },
      { id: 'etl', label: 'Python / Pandas', sub: 'ETL Workers', x: -1.35, y: 1.15, z: 0.2, w: 1.08, d: 0.72, h: 0.26, color: '#22D3EE' },
      { id: 'sql', label: 'PostgreSQL / MySQL', sub: 'ACID Storage', x: 1.15, y: 1.1, z: 0.0, w: 1.24, d: 0.78, h: 0.34, color: '#0EA5E9' },
    ],
    edges: [
      ['rest', 'validation'],
      ['spring', 'validation'],
      ['validation', 'etl'],
      ['validation', 'sql'],
      ['etl', 'sql'],
    ],
  },
  'cloud-ai': {
    id: 'cloud-ai',
    accent: '#F59E0B',
    secondary: '#22D3EE',
    nodes: [
      { id: 'cicd', label: 'GitHub Actions', sub: 'CI/CD Pipeline', x: -1.65, y: -0.95, z: 1.15, w: 1.12, d: 0.72, h: 0.24, color: '#F59E0B' },
      { id: 'containers', label: 'Docker / K8s', sub: 'AWS ECS & Azure', x: 0.05, y: -0.55, z: 0.78, w: 1.18, d: 0.78, h: 0.3, color: '#38BDF8' },
      { id: 'metrics', label: 'Prometheus', sub: 'Observability', x: 1.55, y: -0.1, z: 0.52, w: 1.05, d: 0.72, h: 0.24, color: '#FB923C' },
      { id: 'lakehouse', label: 'Databricks Spark', sub: 'Lakehouse ETL', x: -1.15, y: 1.05, z: 0.25, w: 1.18, d: 0.76, h: 0.28, color: '#10B981' },
      { id: 'genai', label: 'GenAI / LLMs / RAG', sub: 'Inference Engine', x: 0.75, y: 1.25, z: 0.05, w: 1.28, d: 0.8, h: 0.34, color: '#22D3EE' },
    ],
    edges: [
      ['cicd', 'containers'],
      ['containers', 'metrics'],
      ['containers', 'lakehouse'],
      ['lakehouse', 'genai'],
      ['containers', 'genai'],
    ],
  },
};

const ISO_COS = Math.cos(Math.PI / 6); // ~0.866
const ISO_SIN = Math.sin(Math.PI / 6); // 0.5

/**
 * Pure 3D -> 2D isometric projection with subtle parallax tilt.
 */
export function projectIso(x, y, z, originX, originY, scale, parallaxX = 0, parallaxY = 0) {
  const rx = x + parallaxX * 0.22;
  const ry = y + parallaxY * 0.16;
  const sx = originX + (rx - ry) * ISO_COS * scale;
  const sy = originY + (rx + ry) * ISO_SIN * scale - z * scale * 1.12;
  return { x: sx, y: sy };
}

export function getSafeOriginY(nodes, height, scale) {
  const topPadding = 12;
  const labelOffset = 21;
  const maxFloat = 0.415;
  const topmostLabel = nodes.reduce((top, node) => {
    const projectedOffset =
      (node.x + node.y - 0.38) * ISO_SIN * scale -
      (node.z + node.h + maxFloat + 0.14) * scale * 1.12;
    return Math.min(top, projectedOffset - labelOffset);
  }, 0);

  return Math.max(height * 0.58, topPadding - topmostLabel);
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export class IsometricScene {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.mode = options.initialMode || 'fullstack';
    this.onFps = options.onFps || null;
    this.rafId = null;
    this.running = false;
    this.time = 0;
    this.lastFrame = 0;
    this.fpsFrames = 0;
    this.fpsAccum = 0;
    this.currentFps = 60;
    this.pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.transitionProgress = 1;
    this.width = 640;
    this.height = 420;

    this._handleResize = this.resize.bind(this);
    this._handlePointerMove = this.onPointerMove.bind(this);
    this._handlePointerLeave = this.onPointerLeave.bind(this);
    this._loop = this.loop.bind(this);

    this.packets = this.buildPackets();
  }

  buildPackets() {
    const config = ISO_MODES[this.mode] || ISO_MODES.fullstack;
    const packets = [];
    config.edges.forEach(([from, to], idx) => {
      packets.push({
        from,
        to,
        t: (idx * 0.23) % 1,
        speed: 0.26 + (idx % 3) * 0.06,
      });
      packets.push({
        from,
        to,
        t: (idx * 0.23 + 0.5) % 1,
        speed: 0.26 + (idx % 3) * 0.06,
      });
    });
    return packets;
  }

  setMode(mode) {
    if (!ISO_MODES[mode] || mode === this.mode) return false;
    this.mode = mode;
    this.transitionProgress = 0;
    this.packets = this.buildPackets();
    return true;
  }

  resize() {
    if (!this.canvas || !this.canvas.parentElement) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(300, Math.floor(rect.width));
    this.height = Math.max(300, Math.floor(rect.height));
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  onPointerMove(event) {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    this.pointer.targetX = Math.max(-1, Math.min(1, nx));
    this.pointer.targetY = Math.max(-1, Math.min(1, ny));
  }

  onPointerLeave() {
    this.pointer.targetX = 0;
    this.pointer.targetY = 0;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.resize();
    window.addEventListener('resize', this._handleResize);
    this.canvas.addEventListener('pointermove', this._handlePointerMove);
    this.canvas.addEventListener('pointerleave', this._handlePointerLeave);
    this.lastFrame = performance.now();
    this.rafId = requestAnimationFrame(this._loop);
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener('resize', this._handleResize);
    this.canvas.removeEventListener('pointermove', this._handlePointerMove);
    this.canvas.removeEventListener('pointerleave', this._handlePointerLeave);
  }

  loop(now) {
    if (!this.running) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrame) / 1000));
    this.lastFrame = now;
    this.time += dt;

    this.fpsFrames += 1;
    this.fpsAccum += dt;
    if (this.fpsAccum >= 0.5) {
      this.currentFps = Math.round(this.fpsFrames / this.fpsAccum);
      this.fpsFrames = 0;
      this.fpsAccum = 0;
      if (this.onFps) this.onFps(this.currentFps);
    }

    this.pointer.x += (this.pointer.targetX - this.pointer.x) * Math.min(1, dt * 7);
    this.pointer.y += (this.pointer.targetY - this.pointer.y) * Math.min(1, dt * 7);
    if (this.transitionProgress < 1) {
      this.transitionProgress = Math.min(1, this.transitionProgress + dt * 3.4);
    }

    this.packets.forEach((p) => {
      p.t = (p.t + p.speed * dt) % 1;
    });

    this.draw();
    this.rafId = requestAnimationFrame(this._loop);
  }

  drawBasePlane(ctx, originX, originY, scale, accent) {
    const half = 2.65;
    const corners = [
      projectIso(-half, -half, -0.32, originX, originY, scale, this.pointer.x, this.pointer.y),
      projectIso(half, -half, -0.32, originX, originY, scale, this.pointer.x, this.pointer.y),
      projectIso(half, half, -0.32, originX, originY, scale, this.pointer.x, this.pointer.y),
      projectIso(-half, half, -0.32, originX, originY, scale, this.pointer.x, this.pointer.y),
    ];

    ctx.beginPath();
    ctx.moveTo(corners[0].x, corners[0].y);
    for (let i = 1; i < corners.length; i += 1) {
      ctx.lineTo(corners[i].x, corners[i].y);
    }
    ctx.closePath();

    const grad = ctx.createLinearGradient(corners[0].x, corners[0].y, corners[2].x, corners[2].y);
    grad.addColorStop(0, 'rgba(20, 25, 36, 0.72)');
    grad.addColorStop(1, 'rgba(10, 13, 20, 0.32)');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = hexToRgba(accent, 0.22);
    ctx.lineWidth = 1;
    ctx.stroke();

    // Subtle isometric coordinate lines inside the obsidian plinth
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let g = -2; g <= 2; g += 1) {
      const a1 = projectIso(g, -half, -0.32, originX, originY, scale, this.pointer.x, this.pointer.y);
      const a2 = projectIso(g, half, -0.32, originX, originY, scale, this.pointer.x, this.pointer.y);
      ctx.beginPath();
      ctx.moveTo(a1.x, a1.y);
      ctx.lineTo(a2.x, a2.y);
      ctx.stroke();

      const b1 = projectIso(-half, g, -0.32, originX, originY, scale, this.pointer.x, this.pointer.y);
      const b2 = projectIso(half, g, -0.32, originX, originY, scale, this.pointer.x, this.pointer.y);
      ctx.beginPath();
      ctx.moveTo(b1.x, b1.y);
      ctx.lineTo(b2.x, b2.y);
      ctx.stroke();
    }
  }

  drawIsoBox(ctx, node, floatZ, originX, originY, scale) {
    const hw = node.w / 2;
    const hd = node.d / 2;
    const z0 = node.z + floatZ;
    const z1 = z0 + node.h;
    const p = (x, y, z) => projectIso(x, y, z, originX, originY, scale, this.pointer.x, this.pointer.y);

    // Shadow on plinth
    const s0 = p(node.x - hw, node.y - hd, -0.3);
    const s1 = p(node.x + hw, node.y - hd, -0.3);
    const s2 = p(node.x + hw, node.y + hd, -0.3);
    const s3 = p(node.x - hw, node.y + hd, -0.3);
    ctx.beginPath();
    ctx.moveTo(s0.x, s0.y);
    ctx.lineTo(s1.x, s1.y);
    ctx.lineTo(s2.x, s2.y);
    ctx.lineTo(s3.x, s3.y);
    ctx.closePath();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.fill();

    // Top face corners
    const t0 = p(node.x - hw, node.y - hd, z1);
    const t1 = p(node.x + hw, node.y - hd, z1);
    const t2 = p(node.x + hw, node.y + hd, z1);
    const t3 = p(node.x - hw, node.y + hd, z1);

    // Bottom visible corners
    const b1 = p(node.x + hw, node.y - hd, z0);
    const b2 = p(node.x + hw, node.y + hd, z0);
    const b3 = p(node.x - hw, node.y + hd, z0);

    // Left extruded face
    ctx.beginPath();
    ctx.moveTo(t3.x, t3.y);
    ctx.lineTo(t2.x, t2.y);
    ctx.lineTo(b2.x, b2.y);
    ctx.lineTo(b3.x, b3.y);
    ctx.closePath();
    ctx.fillStyle = '#0D121C';
    ctx.fill();
    ctx.strokeStyle = hexToRgba(node.color, 0.35);
    ctx.lineWidth = 1;
    ctx.stroke();

    // Right extruded face
    ctx.beginPath();
    ctx.moveTo(t1.x, t1.y);
    ctx.lineTo(t2.x, t2.y);
    ctx.lineTo(b2.x, b2.y);
    ctx.lineTo(b1.x, b1.y);
    ctx.closePath();
    ctx.fillStyle = '#131A27';
    ctx.fill();
    ctx.strokeStyle = hexToRgba(node.color, 0.45);
    ctx.stroke();

    // Top metallic face
    ctx.beginPath();
    ctx.moveTo(t0.x, t0.y);
    ctx.lineTo(t1.x, t1.y);
    ctx.lineTo(t2.x, t2.y);
    ctx.lineTo(t3.x, t3.y);
    ctx.closePath();
    const topGrad = ctx.createLinearGradient(t0.x, t0.y, t2.x, t2.y);
    topGrad.addColorStop(0, hexToRgba(node.color, 0.32));
    topGrad.addColorStop(0.55, 'rgba(24, 31, 46, 0.94)');
    topGrad.addColorStop(1, 'rgba(13, 17, 26, 0.96)');
    ctx.fillStyle = topGrad;
    ctx.fill();
    ctx.strokeStyle = hexToRgba(node.color, 0.8);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Node badge label floating cleanly above top face center
    const center = p(node.x, node.y, z1 + 0.14);
    ctx.save();
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const textW = Math.max(ctx.measureText(node.label).width + 18, 86);
    const pillH = 22;

    ctx.fillStyle = 'rgba(8, 10, 15, 0.88)';
    ctx.strokeStyle = hexToRgba(node.color, 0.55);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(center.x - textW / 2, center.y - pillH / 2 - 10, textW, pillH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F1F5F9';
    ctx.fillText(node.label, center.x, center.y - 10);

    ctx.font = '500 9.5px "Inter", sans-serif';
    ctx.fillStyle = hexToRgba(node.color, 0.92);
    ctx.fillText(node.sub, center.x, center.y + 9);
    ctx.restore();
  }

  draw() {
    const ctx = this.ctx;
    if (!ctx) return;

    const config = ISO_MODES[this.mode] || ISO_MODES.fullstack;
    const { width, height } = this;
    ctx.clearRect(0, 0, width, height);

    const originX = width * 0.5;
    const scale = Math.min(width, height) * 0.175;
    const originY = getSafeOriginY(config.nodes, height, scale);
    const ease = 1 - Math.pow(1 - this.transitionProgress, 3);

    // Subtle radial ambient light behind the isometric plinth
    const glow = ctx.createRadialGradient(originX, originY - 24, 12, originX, originY, scale * 3.4);
    glow.addColorStop(0, hexToRgba(config.accent, 0.14));
    glow.addColorStop(1, 'rgba(8, 10, 15, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    this.drawBasePlane(ctx, originX, originY, scale, config.accent);

    const nodeMap = new Map();
    const animatedNodes = config.nodes.map((node, index) => {
      const floatZ = Math.sin(this.time * 1.9 + index * 1.15) * 0.065 + (1 - ease) * 0.35;
      const center = projectIso(
        node.x,
        node.y,
        node.z + floatZ + node.h * 0.6,
        originX,
        originY,
        scale,
        this.pointer.x,
        this.pointer.y
      );
      const item = { node, floatZ, center, depth: node.x + node.y };
      nodeMap.set(node.id, item);
      return item;
    });

    // Draw isometric edges
    config.edges.forEach(([fromId, toId]) => {
      const a = nodeMap.get(fromId);
      const b = nodeMap.get(toId);
      if (!a || !b) return;

      ctx.beginPath();
      ctx.moveTo(a.center.x, a.center.y);
      ctx.lineTo(b.center.x, b.center.y);
      ctx.strokeStyle = hexToRgba(config.accent, 0.28);
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Draw animated packets moving along edges
    this.packets.forEach((packet) => {
      const a = nodeMap.get(packet.from);
      const b = nodeMap.get(packet.to);
      if (!a || !b) return;
      const px = a.center.x + (b.center.x - a.center.x) * packet.t;
      const py = a.center.y + (b.center.y - a.center.y) * packet.t;

      ctx.beginPath();
      ctx.arc(px, py, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#F8FAFC';
      ctx.shadowColor = config.accent;
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Painter's algorithm sort (back to front)
    animatedNodes.sort((a, b) => a.depth - b.depth);
    animatedNodes.forEach(({ node, floatZ }) => {
      this.drawIsoBox(ctx, node, floatZ, originX, originY, scale);
    });
  }
}
