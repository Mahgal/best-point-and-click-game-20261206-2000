// Painted scenes as inline SVG: each scene is a backdrop, a keeper figure
// with a lantern, the cat, and clickable hotspots with labels. Hotspot ids
// match the actions in state.js.

function keeperFigure(x, y, lit) {
  const glow = lit ? '<circle cx="34" cy="52" r="30" fill="rgba(255,214,120,.35)"/>' : '';
  return '<g transform="translate(' + x + ' ' + y + ')">' + glow +
    '<circle cx="0" cy="0" r="11" fill="#e8c39a"/>' +
    '<path d="M-13 -6 a13 13 0 0 1 26 0 z" fill="#27406b"/>' +
    '<path d="M-14 62 L-9 10 L9 10 L14 62 Z" fill="#33507e"/>' +
    '<rect x="22" y="34" width="14" height="20" rx="2" fill="#e0a83c" stroke="#7a5514"/>' +
    '<path d="M9 16 L24 34" stroke="#33507e" stroke-width="6"/>' +
    '</g>';
}

function catFigure(x, y) {
  return '<g transform="translate(' + x + ' ' + y + ')">' +
    '<ellipse cx="0" cy="10" rx="20" ry="10" fill="#2c2c34"/>' +
    '<circle cx="16" cy="0" r="9" fill="#2c2c34"/>' +
    '<path d="M10 -7 L12 -15 L17 -8 Z M20 -8 L24 -15 L25 -6 Z" fill="#2c2c34"/>' +
    '<path d="M-18 8 q-14 -4 -10 -16" stroke="#2c2c34" stroke-width="5" fill="none"/>' +
    '<circle cx="19" cy="-1" r="1.8" fill="#ffd678"/>' +
    '</g>';
}

function hotspot(id, label, x, y, w, h) {
  return '<g class="hotspot" data-act="' + id + '">' +
    '<rect class="glow" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/>' +
    '<text x="' + (x + w / 2) + '" y="' + (y + h + 18) + '" text-anchor="middle">' + label + '</text></g>';
}

function nav(id, label, side) {
  const x = side === 'left' ? 12 : 770;
  return '<g class="navbtn" data-act="' + id + '"><rect x="' + x + '" y="428" width="158" height="34" rx="6"/>' +
    '<text x="' + (x + 79) + '" y="450" text-anchor="middle">' + label + '</text></g>';
}

const dockArt =
  '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16264a"/><stop offset="1" stop-color="#2e4a6b"/></linearGradient></defs>' +
  '<rect width="940" height="300" fill="url(#sky)"/>' +
  '<circle cx="820" cy="62" r="26" fill="#e8e4d8"/><circle cx="808" cy="54" r="22" fill="#16264a"/>' +
  '<path d="M700 300 L716 120 L748 120 L764 300 Z" fill="#101a30"/><rect x="712" y="96" width="40" height="26" fill="#101a30"/>' +
  '<rect y="300" width="940" height="90" fill="#22406b"/>' +
  '<path d="M0 322 q60 -12 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t100 0" stroke="#7ea6d8" fill="none" stroke-width="3"/>' +
  '<rect y="390" width="940" height="90" fill="#4a3826"/>' +
  '<path d="M0 410 H940 M0 440 H940" stroke="#33261a" stroke-width="4"/>' +
  '<path d="M90 372 q40 22 110 0 l-14 22 H104 Z" fill="#5d4630"/>' +
  '<rect x="600" y="330" width="86" height="58" fill="#6b5136" stroke="#33261a" stroke-width="3"/><path d="M600 359 H686 M643 330 V388" stroke="#33261a" stroke-width="3"/>';

const roomArt =
  '<rect width="940" height="360" fill="#3a2f22"/><rect y="360" width="940" height="120" fill="#241a10"/>' +
  '<rect x="90" y="70" width="150" height="190" fill="#16264a" stroke="#5d4630" stroke-width="6"/>' +
  '<path d="M165 70 V260 M90 165 H240" stroke="#5d4630" stroke-width="5"/>' +
  '<circle cx="205" cy="105" r="14" fill="#e8e4d8"/>' +
  '<rect x="300" y="250" width="240" height="18" fill="#5d4630"/><path d="M315 268 V360 M525 268 V360" stroke="#5d4630" stroke-width="10"/>' +
  '<rect x="330" y="285" width="120" height="52" fill="#4a3826" stroke="#241a10" stroke-width="3"/><circle cx="390" cy="311" r="6" fill="#e0a83c"/>' +
  '<rect x="470" y="228" width="52" height="22" fill="#ece5d3" transform="rotate(-4 496 239)"/>' +
  '<path d="M700 360 L800 180 L840 180 L760 360 Z" fill="#2c2c34"/><path d="M716 330 H780 M736 290 H800 M758 250 H820" stroke="#4a4a55" stroke-width="6"/>';

function lampArt(lit) {
  const beam = lit
    ? '<path d="M470 110 L60 40 L60 200 Z" fill="rgba(255,232,160,.4)"/><path d="M470 110 L880 40 L880 200 Z" fill="rgba(255,232,160,.4)"/><circle cx="470" cy="110" r="34" fill="#ffe9b0"/>'
    : '<circle cx="470" cy="110" r="20" fill="#3a4a6b"/>';
  return '<rect width="940" height="330" fill="#101a33"/><rect y="330" width="940" height="150" fill="#2a3550"/>' +
    '<rect x="60" y="50" width="820" height="240" fill="none" stroke="#3a4a6b" stroke-width="8"/>' +
    '<path d="M470 50 V290 M270 50 V290 M670 50 V290" stroke="#3a4a6b" stroke-width="6"/>' +
    beam +
    '<path d="M420 290 L440 140 H500 L520 290 Z" fill="#27406b"/><rect x="432" y="84" width="76" height="56" fill="none" stroke="#e0a83c" stroke-width="5"/>' +
    '<rect x="110" y="280" width="120" height="86" fill="#33507e" stroke="#16203a" stroke-width="4"/><circle cx="210" cy="323" r="7" fill="#e0a83c"/>';
}

export function sceneSvg(night) {
  const lit = night.flags.lampLit;
  let art = '';
  let spots = '';
  if (night.scene === 'dock') {
    art = dockArt;
    spots = hotspot('crate', 'Supply crate', 598, 326, 92, 66) +
      hotspot('boat', 'Rowboat', 84, 356, 128, 48) +
      hotspot('cat', 'Miso the cat', 392, 372, 76, 44) +
      catFigure(430, 392) + keeperFigure(300, 356, true) +
      nav('to-room', 'Keeper room >', 'right');
  } else if (night.scene === 'room') {
    art = roomArt;
    spots = hotspot('drawer', 'Rusted drawer', 326, 282, 128, 58) +
      hotspot('logbook', 'Keeper log', 462, 220, 72, 38) +
      hotspot('cat', 'Miso the cat', 600, 330, 76, 44) +
      catFigure(638, 350) + keeperFigure(240, 300, true) +
      nav('to-dock', '< Dock', 'left') + nav('to-lamp', 'Lamp room >', 'right');
  } else {
    art = lampArt(lit);
    spots = hotspot('cabinet', 'Lamp cabinet', 106, 276, 128, 94) +
      hotspot('lamp', 'The lamp', 428, 78, 84, 70) +
      hotspot('cat', 'Miso the cat', 700, 356, 76, 44) +
      catFigure(738, 376) + keeperFigure(560, 330, true) +
      nav('to-room', '< Keeper room', 'left');
  }
  return '<svg viewBox="0 0 940 480" role="img" aria-label="scene">' + art + spots + '</svg>';
}

export const SCENE_NAMES = { dock: 'The Dock', room: 'Keeper Room', lamp: 'Lamp Room' };

export const ITEM_ICONS = {
  'oil can': '<svg viewBox="0 0 40 40"><rect x="12" y="14" width="16" height="20" rx="3" fill="#e0a83c"/><path d="M20 14 L30 6" stroke="#e0a83c" stroke-width="4"/><circle cx="31" cy="5" r="2.5" fill="#f4d98c"/></svg>',
  'brass key': '<svg viewBox="0 0 40 40"><circle cx="13" cy="13" r="7" fill="none" stroke="#e0a83c" stroke-width="4"/><path d="M18 18 L32 32 M26 26 L32 20 M30 30 L36 24" stroke="#e0a83c" stroke-width="4"/></svg>',
  'lens': '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="12" fill="#7ea6d8" opacity=".75"/><circle cx="20" cy="20" r="12" fill="none" stroke="#cfe0ff" stroke-width="3"/><circle cx="16" cy="16" r="4" fill="#e8f2ff"/></svg>',
};
