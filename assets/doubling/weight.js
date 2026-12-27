(function () {
  const plot = document.querySelector('#weight-plot');
  const demo = plot.querySelector('.weight-demo');
  const factor = plot.querySelector('#weight-factor');
  const svg = plot.querySelector('svg');
  const fmt = n => String(+n.toFixed(4));
  const set = (key, text) => {
    plot.querySelector(`[data-value="${key}"]`).textContent = text;
  };

  // Both models start with an effective column c * (2, 1, 0).
  // A change d to the first parameter adds d in A and c*d in B.
  function evaluate(type, c, gain, d) {
    const z = [3 * (2 * c + gain * d), 3 * c, 0];
    const dz = 3 * gain;
    if (type === 'relu') return {y: Math.max(0, z[0]), slope: z[0] > 0 ? dz : 0};

    const center = type === 'ln';
    const mean = center ? (z[0] + z[1] + z[2]) / 3 : 0;
    const v = z.map(x => x - mean);
    const divisor = center ? 3 : 1;
    const r = Math.hypot(...v) / Math.sqrt(divisor);
    const y = v[0] / r;
    // Diagonal entry of the normalization Jacobian, times dz/d(parameter).
    const slope = dz * ((center ? 2 / 3 : 1) - y * y / divisor) / r;
    return {y, slope};
  }

  function render() {
    const type = plot.querySelector('input:checked').value;
    const c = factor.valueAsNumber;
    const a = evaluate(type, c, 1, 0);
    const b = evaluate(type, c, c, 0);
    set('scale', c + '×');
    set('output', fmt(a.y));
    set('stored', fmt(a.slope));
    set('forward', fmt(b.slope));
    set('note', c === 1 ? 'At 1×, the curves coincide.' :
      type === 'relu' ? `The solid line keeps its slope of 3. The dashed line is ${c} times as steep.` :
      `The dashed curve stays fixed. The solid curve’s slope at the dot is divided by ${c}.`);

    const width = svg.clientWidth;
    const height = svg.clientHeight;
    if (!width || !height) return;
    const left = 43, right = width - 19, top = 35, bottom = height - 51;
    const ticks = type === 'relu' ? [-6, -3, 0, 3, 6].map(v => v + a.y) :
      type === 'l2' ? [0.82, 0.85, 0.88, 0.91, 0.94] : [1.05, 1.1, 1.15, 1.2, 1.25, 1.3];
    const x = d => left + (d + 0.5) * (right - left);
    const y = v => bottom - (v - ticks[0]) * (bottom - top) / (ticks.at(-1) - ticks[0]);
    const label = (u, v, text, anchor = 'middle') =>
      `<text x="${u}" y="${v}" text-anchor="${anchor}" fill="currentColor">${text}</text>`;
    const line = (gain, style) => {
      const points = [];
      for (let i = 0; i <= 100; i++) {
        const d = (i - 50) / 100;
        points.push([x(d).toFixed(2), y(evaluate(type, c, gain, d).y).toFixed(2)]);
      }
      return `<polyline points="${points.join(' ')}" fill="none" stroke-width="3" ${style}/>`;
    };

    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.innerHTML = [
      label(left, 16, 'Output', 'start'),
      ...ticks.map(t => `<path d="M${left} ${y(t)} H${right}" stroke="var(--line)"/>` +
        label(left - 9, y(t) + 4, fmt(t), 'end')),
      `<path d="M${x(0)} ${top} V${bottom}" stroke="#908d85" stroke-dasharray="3 4"/>`,
      ...[-0.5, -0.25, 0, 0.25, 0.5].map(d => label(x(d), bottom + 19,
        d === 0 ? '0' : (d > 0 ? '+' : '−') + Math.abs(d))),
      label(x(0), height - 6, 'Change to the trainable weight'),
      line(1, 'stroke="var(--stored)"'),
      line(c, 'stroke="var(--forward)" stroke-dasharray="8 5"'),
      `<circle cx="${x(0)}" cy="${y(a.y)}" r="5.5" fill="#242321" stroke="white" stroke-width="2"/>`
    ].join('');
  }

  demo.hidden = false;
  render();
  plot.querySelector('.weight-fallback').hidden = true;
  plot.addEventListener('input', render);
  document.querySelector('a[href="#weight-plot"]').addEventListener('click', () => {
    plot.querySelector('input[value="ln"]').checked = true;
    render();
  });
  new ResizeObserver(render).observe(svg);
})();
