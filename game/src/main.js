// Boot: start a fresh night, or a screenshot preset when ?shot= names
// one (dock, room, lamp, win) so captures show each scene at its best.

import { createNight, act } from './state.js';
import { render } from './render.js';
import { bindInput } from './input.js';

const night = createNight();
const shot = new URLSearchParams(location.search).get('shot');

if (shot === 'room') {
  act(night, 'crate');
  act(night, 'to-room');
} else if (shot === 'lamp') {
  act(night, 'crate');
  act(night, 'to-room');
  act(night, 'drawer');
  act(night, 'to-lamp');
} else if (shot === 'win') {
  act(night, 'crate');
  act(night, 'to-room');
  act(night, 'drawer');
  act(night, 'to-lamp');
  act(night, 'cabinet');
  act(night, 'lamp');
  act(night, 'lamp');
}

bindInput(night);
render(night);
