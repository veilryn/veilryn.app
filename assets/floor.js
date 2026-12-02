// The moving grid floor at the bottom of each page: a perspective grid drawn with real anti-aliased lines.
// Each moving line fades out by how close it is to its neighbours on screen, so lines vanish before they get
// thin enough to shimmer. Decoration only: without JavaScript the floor stays empty.
(() => {
  const c = document.querySelector('canvas.floor');
  if (!c || !c.getContext) return;
  const g = c.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const PERIOD = 4000; // ms for the grid to move one tile closer
  let lastKey = '';

  function draw(t) {
    const dpr = devicePixelRatio || 1;
    const W = Math.round(c.clientWidth * dpr), H = Math.round(c.clientHeight * dpr);
    if (!W || !H) return;
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    g.clearRect(0, 0, W, H);

    // Camera: horizon at the canvas top, the nearest line (depth 1) at the bottom edge.
    const tile = 80 * dpr, s = tile / H, cx = W / 2;
    const fadeGap = 4 * dpr, fullGap = 28 * dpr;   // on-screen line gap where lines vanish / reach full strength
    const zFar = Math.sqrt(H * s / fadeGap);        // depth where the gap between lines is fadeGap
    const yFar = H / zFar;
    const ink = g.createLinearGradient(0, H, 0, yFar);
    ink.addColorStop(0, 'rgba(255,255,255,0.30)');
    ink.addColorStop(0.6, 'rgba(255,255,255,0.10)');
    ink.addColorStop(1, 'rgba(255,255,255,0)');
    g.strokeStyle = ink;
    g.lineWidth = dpr;

    // Lines across, sliding towards the viewer.
    const phase = still.matches ? 0 : (t % PERIOD) / PERIOD * s;
    for (let z = 1 - phase; z < zFar; z += s) {
      if (z <= 0.2) continue;
      const k = Math.min(1, Math.max(0, (H * s / (z * z) - fadeGap) / (fullGap - fadeGap)));
      if (k <= 0) break;
      g.globalAlpha = k;
      g.beginPath();
      g.moveTo(0, H / z);
      g.lineTo(W, H / z);
      g.stroke();
    }
    g.globalAlpha = 1;

    // Lines running to the horizon. They don't move, so they never shimmer.
    g.beginPath();
    const n = Math.ceil((W * 2) / tile);
    for (let i = -n; i <= n; i++) {
      const xw = i * s;
      g.moveTo(cx + H * xw, H);
      g.lineTo(cx + H * xw / zFar, yFar);
    }
    g.stroke();
  }

  function frame(t) {
    const r = c.getBoundingClientRect();
    const visible = r.bottom > 0 && r.top < innerHeight;
    const key = `${c.clientWidth}x${c.clientHeight}@${devicePixelRatio}`;
    // Reduced motion: draw one still frame, again only when the size changes.
    if (visible && (!still.matches || key !== lastKey)) { draw(t); lastKey = key; }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
