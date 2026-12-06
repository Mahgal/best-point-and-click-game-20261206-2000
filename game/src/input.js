// Input: click hotspots and nav buttons; keys 1-4 trigger the visible
// hotspots in order, A/D or arrow keys move between scenes.

import { act } from './state.js';
import { render } from './render.js';

export function bindInput(night) {
  const stage = document.getElementById('stage');
  stage.addEventListener('click', (ev) => {
    const g = ev.target.closest('[data-act]');
    if (!g) return;
    if (act(night, g.getAttribute('data-act'))) render(night);
  });
  document.getElementById('restart').addEventListener('click', () => location.reload());
  document.addEventListener('keydown', (ev) => {
    const spots = Array.from(stage.querySelectorAll('[data-act]'));
    if (ev.key >= '1' && ev.key <= '4') {
      const g = spots[Number(ev.key) - 1];
      if (g && act(night, g.getAttribute('data-act'))) render(night);
    } else if (ev.key === 'a' || ev.key === 'A' || ev.key === 'ArrowLeft') {
      const back = night.scene === 'room' ? 'to-dock' : night.scene === 'lamp' ? 'to-room' : null;
      if (back && act(night, back)) render(night);
    } else if (ev.key === 'd' || ev.key === 'D' || ev.key === 'ArrowRight') {
      const fwd = night.scene === 'dock' ? 'to-room' : night.scene === 'room' ? 'to-lamp' : null;
      if (fwd && act(night, fwd)) render(night);
    }
  });
}
