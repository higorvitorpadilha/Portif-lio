/**
 * Metallic 3D Tilt & Cursor-Following Specular Reflection controller.
 */

export function computeTiltState(clientX, clientY, rect, maxTiltDeg = 9) {
  if (!rect || rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 };
  }
  const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
  const rotateY = (relX - 0.5) * 2 * maxTiltDeg;
  const rotateX = (0.5 - relY) * 2 * maxTiltDeg;
  return {
    rotateX: Number(rotateX.toFixed(2)),
    rotateY: Number(rotateY.toFixed(2)),
    glowX: Number((relX * 100).toFixed(1)),
    glowY: Number((relY * 100).toFixed(1)),
  };
}

export function attachTiltCards(root = document) {
  const cards = root.querySelectorAll('[data-tilt-card]');
  cards.forEach((card) => {
    if (card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const { rotateX, rotateY, glowX, glowY } = computeTiltState(
        event.clientX,
        event.clientY,
        rect,
        8
      );
      card.style.setProperty('--rx', `${rotateX}deg`);
      card.style.setProperty('--ry', `${rotateY}deg`);
      card.style.setProperty('--mx', `${glowX}%`);
      card.style.setProperty('--my', `${glowY}%`);
      card.classList.add('is-tilting');
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '0%');
      card.classList.remove('is-tilting');
    });
  });
}
