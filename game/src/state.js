// Night state and the one puzzle loop: oil frees the drawer, the drawer
// holds the brass key, the key opens the lamp cabinet, the cabinet holds
// the lens, the lens must seat before the lamp will light. Every action
// burns one unit of lantern fuel; at zero the dark wins.

export const MAX_FUEL = 16;

export function createNight() {
  return {
    scene: 'dock',
    fuel: MAX_FUEL,
    status: 'playing',
    satchel: [],
    flags: { drawerOpen: false, cabinetOpen: false, lensSeated: false, lampLit: false },
    memory: { metCat: false, catWarned: false, readLog: false, triedLampBare: false },
    speaker: 'Keeper',
    line: 'Night falls and the storm is coming. The lamp is dark, the fleet is out there, and my lantern will not burn forever.',
  };
}

function carries(night, item) {
  return night.satchel.indexOf(item) >= 0;
}

function say(night, speaker, line) {
  night.speaker = speaker;
  night.line = line;
}

// Returns true when the action changed something worth re-rendering.
export function act(night, id) {
  if (night.status !== 'playing') return false;
  night.fuel -= 1;
  if (id === 'crate') {
    if (!carries(night, 'oil can')) {
      night.satchel.push('oil can');
      say(night, 'Keeper', 'Inside the supply crate: a full oil can. Good. Rust fears this stuff.');
    } else say(night, 'Keeper', 'The crate is empty now. Just straw and a smell of tar.');
  } else if (id === 'boat') {
    say(night, 'Keeper', 'My rowboat knocks the piles. Nobody leaves until the lamp burns.');
  } else if (id === 'cat') {
    if (!night.memory.metCat) {
      night.memory.metCat = true;
      say(night, 'Miso the cat', 'Mrrp. You smell of storm, keeper. The drawer upstairs sticks. It always sticks.');
    } else if (night.flags.drawerOpen && !night.memory.catWarned) {
      night.memory.catWarned = true;
      say(night, 'Miso the cat', 'You oiled the drawer. I heard the key sing. The cabinet is next, then the lens. Mind the dark.');
    } else if (night.flags.lensSeated) {
      say(night, 'Miso the cat', 'The lens is seated. One click left, keeper. Do not dawdle.');
    } else {
      say(night, 'Miso the cat', 'I watch. I remember. Hurry, but do not waste the light.');
    }
  } else if (id === 'drawer') {
    if (night.flags.drawerOpen) say(night, 'Keeper', 'The drawer hangs open, empty but for dust.');
    else if (carries(night, 'oil can')) {
      night.flags.drawerOpen = true;
      night.satchel.push('brass key');
      say(night, 'Keeper', 'Oil creeps into the rust and the drawer gives. Inside: a brass key, still warm from my hand.');
    } else say(night, 'Keeper', 'Rusted shut. It needs oil before it needs force.');
  } else if (id === 'logbook') {
    night.memory.readLog = true;
    say(night, 'Keeper log', '"Oil the drawer. Key opens the lamp cabinet. Lens first, then light. Feed the cat."');
  } else if (id === 'cabinet') {
    if (night.flags.cabinetOpen) say(night, 'Keeper', 'The cabinet is empty now. The lens is what mattered.');
    else if (carries(night, 'brass key')) {
      night.flags.cabinetOpen = true;
      night.satchel.push('lens');
      say(night, 'Keeper', 'The brass key turns sweetly. I lift out the spare lens, wrapped in oiled cloth.');
    } else say(night, 'Keeper', 'Locked. The keyhole is brass, worn bright by generations of keepers.');
  } else if (id === 'lamp') {
    if (night.flags.lampLit) say(night, 'Keeper', 'It burns steady. Let it burn.');
    else if (!night.flags.lensSeated && carries(night, 'lens')) {
      night.flags.lensSeated = true;
      night.satchel.splice(night.satchel.indexOf('lens'), 1);
      say(night, 'Keeper', 'The lens seats with a click that rings up the tower. Now, light.');
    } else if (night.flags.lensSeated) {
      night.flags.lampLit = true;
      night.status = 'won';
      say(night, 'Keeper', 'Light spills across the water. The fleet will find the harbor tonight.');
    } else {
      night.memory.triedLampBare = true;
      say(night, 'Keeper', 'The housing is empty. A lamp without its lens is just a candle in a cage.');
    }
  } else if (id === 'to-room') { night.scene = 'room'; say(night, 'Keeper', 'Up into the keeper room. Mind the third step; it complains.'); }
  else if (id === 'to-dock') { night.scene = 'dock'; say(night, 'Keeper', 'Back down to the dock. The sea is getting louder.'); }
  else if (id === 'to-lamp') { night.scene = 'lamp'; say(night, 'Keeper', 'Up the iron stairs. The lamp room smells of brass and rain.'); }
  else say(night, 'Keeper', 'Nothing answers that.');
  if (night.status === 'playing' && night.fuel <= 0) {
    night.status = 'lost';
    say(night, 'Keeper', 'The lantern gutters... and dies. The dark wins tonight.');
  }
  return true;
}
