// One score readout per attack. The game owns points, rewards and the hit order.
export function createPoints(host) {
  let node, total = 0, gold = false;
  function begin() {
    node?.remove();
    node = null;
    total = 0;
    gold = false;
  }
  function hit(e, p, sweeping) {
    if (!sweeping) begin();
    if (!sweeping && (!p.front || p.x <= 0 || p.x >= 1)) return;
    total += e.points;
    gold ||= e.kind === 'gold';
    if (!node?.isConnected) {
      const el = document.createElement('span');
      el.className = 'mp-pop mp-points';
      const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
      const x = sweeping ? .50 : clamp(p.x + (p.x > .5 ? -.09 : .09), .15, .85);
      const y = sweeping ? .236 : clamp(p.y - .117, .214, .63);
      el.style.left = x * 100 + '%';
      el.style.top = y * 100 + '%';
      el.addEventListener('animationend', () => el.remove(), { once: true });
      host.append(el);
      node = el;
    } else {
      // Refresh the hold without popping back to a zero-size first frame.
      for (const motion of node.getAnimations()) motion.currentTime = 96;
    }
    node.classList.toggle('is-gold', gold);
    node.classList.toggle('is-rat', e.points < 0);
    node.textContent = e.note && !sweeping ? e.note : (total < 0 ? '−' : '+') + Math.abs(total);
  }
  return { begin, hit };
}
