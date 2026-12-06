// DOM rendering: stage SVG, dialogue line, fuel meter, satchel slots,
// and the end-of-night veil.

import { MAX_FUEL } from './state.js';
import { sceneSvg, SCENE_NAMES, ITEM_ICONS } from './scenes.js';

export function render(night) {
  const stage = document.getElementById('stage');
  stage.innerHTML = sceneSvg(night);
  document.getElementById('scenename').textContent = SCENE_NAMES[night.scene];
  document.getElementById('fuel').style.width = Math.max(0, night.fuel / MAX_FUEL * 100) + '%';
  document.getElementById('fuelnum').textContent = night.fuel + ' / ' + MAX_FUEL;
  document.getElementById('speaker').textContent = night.speaker + ':';
  document.getElementById('line').textContent = night.line;
  const slots = document.getElementById('slots');
  slots.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const item = night.satchel[i];
    const div = document.createElement('div');
    div.className = 'slot' + (item ? ' filled' : '');
    div.innerHTML = item ? (ITEM_ICONS[item] || '') + '<span>' + item + '</span>' : '<span>empty</span>';
    slots.appendChild(div);
  }
  if (night.status !== 'playing') {
    const veil = document.createElement('div');
    veil.id = 'endveil';
    const won = night.status === 'won';
    veil.innerHTML = '<h2>' + (won ? 'The light holds' : 'Darkness') + '</h2><p>' +
      (won
        ? 'You lit the lamp with ' + night.fuel + ' fuel to spare. Miso approves, in her way.'
        : 'The lantern died before the lamp was lit. The fleet turns away into the storm.') +
      '</p><button type="button" id="again">Play again</button>';
    stage.appendChild(veil);
    document.getElementById('again').addEventListener('click', () => location.reload());
  }
}
