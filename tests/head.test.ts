import { anglesToward, centeredHead, directionInBody, lookDirection, PILOT_NECK, updateHead, type HeadState } from '../src/flight/head';
import { F47_GAME, makeState, step, type FlightInput, type FlightState } from '../src/flight/model';

const DT = 1 / 120;
const unit = (x: number, y: number, z: number) => {
  const l = Math.hypot(x, y, z);
  return { x: x / l, y: y / l, z: z / l };
};
const angleBetween = (a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }): number =>
  Math.acos(Math.min(1, Math.max(-1, a.x * b.x + a.y * b.y + a.z * b.z)));

const settle = (start: HeadState, goal: HeadState | null, seconds: number, look = { yaw: 0, pitch: 0 }, looking = false): HeadState => {
  let h = start;
  for (let i = 0; i < Math.round(seconds / DT); i++) h = updateHead(h, { padlock: goal, look, looking }, DT).head;
  return h;
};

describe('head angles', () => {
  it('measures a target in airframe axes (flying north: right = east, up = up, forward = north)', () => {
    const s = makeState({ alpha: 0 });
    expect(anglesToward(directionInBody(s, { x: 1, y: 0, z: 0 })).yaw).toBeCloseTo(Math.PI / 2, 6); // east: 90 right
    expect(anglesToward(directionInBody(s, { x: 0, y: 1, z: 0 })).pitch).toBeCloseTo(Math.PI / 2, 6); // up
    expect(anglesToward(directionInBody(s, { x: 0, y: 0, z: -1 }))).toEqual({ yaw: 0, pitch: 0 }); // dead ahead
  });

  it('accounts for the nose being off the flight path', () => {
    const s = makeState({ alpha: 0.2 }); // nose 0.2 rad above the path
    expect(anglesToward(directionInBody(s, { x: 0, y: 0, z: -1 })).pitch).toBeCloseTo(-0.2, 6); // the path is below the nose
  });

  it('the look direction round-trips with the target angles', () => {
    const s = makeState({ roll: 0.7, pitch: 0.3, heading: 1, alpha: 0.1 });
    const target = unit(0.3, 0.2, -1);
    const h = anglesToward(directionInBody(s, target));
    const look = lookDirection(s, h);
    expect(angleBetween(look, target)).toBeLessThan(1e-6);
  });
});

describe('padlock', () => {
  it('swings onto a target within half a second', () => {
    const goal = { yaw: 1.0, pitch: 0.3 };
    const h = settle(centeredHead(), goal, 0.5);
    expect(Math.abs(h.yaw - goal.yaw)).toBeLessThan(0.05);
    expect(Math.abs(h.pitch - goal.pitch)).toBeLessThan(0.05);
  });

  it('never turns faster than the swing limit', () => {
    let h = centeredHead();
    let prev = h.yaw;
    for (let i = 0; i < 120; i++) {
      h = updateHead(h, { padlock: { yaw: 2.0, pitch: 0 }, look: { yaw: 0, pitch: 0 }, looking: false }, DT).head;
      expect(h.yaw - prev).toBeLessThanOrEqual(6 * DT + 1e-9);
      prev = h.yaw;
    }
  });

  it('stops at the neck limit and says the target is out of reach when it is behind', () => {
    const behind = anglesToward({ x: 0.2, y: 0, z: -1 }); // slightly right of dead astern (airframe axes: z is forward)
    let h = centeredHead();
    let inLimits = true;
    for (let i = 0; i < 240; i++) {
      const u = updateHead(h, { padlock: behind, look: { yaw: 0, pitch: 0 }, looking: false }, DT);
      expect(u.head.yaw).toBeLessThanOrEqual(PILOT_NECK.yaw + 1e-9);
      h = u.head;
      inLimits = u.padlockInLimits;
    }
    expect(h.yaw).toBeCloseTo(PILOT_NECK.yaw, 2);
    expect(inLimits).toBe(false);
  });

  it('turns the head through the front, never through the back', () => {
    let h = centeredHead();
    let prev = 0;
    for (let i = 0; i < 240; i++) {
      h = updateHead(h, { padlock: { yaw: -3.0, pitch: 0 }, look: { yaw: 0, pitch: 0 }, looking: false }, DT).head;
      expect(h.yaw).toBeLessThanOrEqual(prev + 1e-9); // monotonic toward the left, no wrap to +pi
      prev = h.yaw;
    }
    expect(h.yaw).toBeCloseTo(-PILOT_NECK.yaw, 2);
  });
});

describe('free look', () => {
  it('moves by the requested amount, clamps at the neck limits, and springs back when released', () => {
    let h = updateHead(centeredHead(), { padlock: null, look: { yaw: 0.5, pitch: -0.2 }, looking: true }, DT).head;
    expect(h).toEqual({ yaw: 0.5, pitch: -0.2 });
    h = updateHead(h, { padlock: null, look: { yaw: 9, pitch: 9 }, looking: true }, DT).head;
    expect(h).toEqual({ yaw: PILOT_NECK.yaw, pitch: PILOT_NECK.pitchUp });
    // Held still while the player keeps the drag down...
    expect(updateHead(h, { padlock: null, look: { yaw: 0, pitch: 0 }, looking: true }, DT).head).toEqual(h);
    // ...and back to centre after release.
    const back = settle(h, null, 2);
    expect(Math.abs(back.yaw)).toBeLessThan(0.01);
    expect(Math.abs(back.pitch)).toBeLessThan(0.01);
  });

  it('does not touch the flight path', () => {
    const input: FlightInput = { pitch: 0.4, roll: 0.3, throttle: 0.8, assist: 'standard' };
    const run = (): FlightState => {
      let s = makeState({ speed: 250 });
      let h = centeredHead();
      for (let i = 0; i < 600; i++) {
        s = step(s, input, DT, F47_GAME);
        h = updateHead(h, { padlock: { yaw: 1, pitch: 0.2 }, look: { yaw: 0, pitch: 0 }, looking: false }, DT).head;
      }
      return s;
    };
    let plain = makeState({ speed: 250 });
    for (let i = 0; i < 600; i++) plain = step(plain, input, DT, F47_GAME);
    expect(run()).toEqual(plain); // the head module has no way to feed back into the airframe
  });
});

describe('padlock through a hard turn', () => {
  it('keeps the target in view (within 5 degrees of the eye direction) through six seconds of a 6 G turn', () => {
    // Target 2.5 km out, up and to the right; the jet pulls 6 G toward it. After about 7.5 s the target passes
    // below the nose beyond the neck's downward limit, which is why the run stops at 6 s.
    const target = { x: 1900, y: 3300, z: -1600 };
    let s = makeState({ speed: 250, roll: 1.2 });
    let h = centeredHead();
    let worst = 0;
    let reachable = true;
    for (let i = 0; i < 6 * 120; i++) {
      s = step(s, { pitch: 0.7, roll: 0, throttle: 1, assist: 'standard' }, DT, F47_GAME);
      const dir = unit(target.x - s.x, target.y - (s.y + 1.2), target.z - s.z);
      const u = updateHead(h, { padlock: anglesToward(directionInBody(s, dir)), look: { yaw: 0, pitch: 0 }, looking: false }, DT);
      h = u.head;
      reachable &&= u.padlockInLimits;
      if (i > 0.7 * 120) worst = Math.max(worst, angleBetween(lookDirection(s, h), dir));
    }
    expect(reachable).toBe(true);
    expect((worst * 180) / Math.PI).toBeLessThan(5);
  });
});
