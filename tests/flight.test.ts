import {
  attitude,
  availableG,
  bodyBasis,
  commandedG,
  F47_GAME,
  initialState,
  J50_GAME,
  makeState,
  pathAttitude,
  step,
  type Airframe,
  type FlightInput,
  type FlightState,
} from '../src/flight/model';

const DT = 1 / 120;

/** Flies `seconds`, calling `watch` after every step. */
const fly = (s: FlightState, input: FlightInput | ((t: number) => FlightInput), seconds: number, af: Airframe = F47_GAME, watch?: (s: FlightState) => void): FlightState => {
  let st = s;
  for (let i = 0; i < Math.round(seconds / DT); i++) {
    st = step(st, typeof input === 'function' ? input(i * DT) : input, DT, af);
    watch?.(st);
  }
  return st;
};

const neutral = (throttle = 0.6, assist: FlightInput['assist'] = 'standard'): FlightInput => ({ pitch: 0, roll: 0, throttle, assist });
const norm = (x: number, y: number, z: number): number => Math.hypot(x, y, z);

describe('flight model: basics', () => {
  it('holds altitude and heading in wings-level 1 G flight', () => {
    const s = fly(initialState(), neutral(), 10);
    expect(Math.abs(s.y - 3000)).toBeLessThan(5);
    expect(pathAttitude(s).heading).toBeCloseTo(0, 3);
    expect(s.z).toBeLessThan(-2000); // flew north
  });

  it('turns right when banked right and pulling', () => {
    const s = fly(makeState({ roll: Math.PI / 3 }), { pitch: 0.4, roll: 0, throttle: 1 }, 5);
    const h = pathAttitude(s).heading;
    expect(h).toBeGreaterThan(0.3);
    expect(h).toBeLessThan(Math.PI);
  });

  it('sinks when banked hard with neutral stick (standard)', () => {
    const s = fly(makeState({ roll: Math.PI / 3 }), neutral(1), 5);
    expect(s.y).toBeLessThan(2950);
  });

  it('accelerates with full throttle and bleeds speed in a hard pull', () => {
    expect(fly(initialState(), neutral(1), 10).speed).toBeGreaterThan(250);
    expect(fly(makeState({ roll: 1.4 }), { pitch: 1, roll: 0, throttle: 0.3 }, 6).speed).toBeLessThan(250);
  });

  it('limits G by speed and structure', () => {
    expect(availableG(500)).toBe(9);
    expect(availableG(115)).toBeCloseTo(2.25, 2);
    expect(commandedG(0, 300)).toBe(1);
    expect(commandedG(1, 300)).toBe(9);
    expect(commandedG(-1, 300)).toBe(-3);
  });

  it('crashes into the ground and then stops updating', () => {
    const s = fly(makeState({ y: 100, pitch: -1 }), neutral(), 5);
    expect(s.crashed).toBe(true);
    expect(step(s, neutral(), 1)).toBe(s);
  });

  it('is deterministic', () => {
    const input: FlightInput = { pitch: 0.3, roll: 0.2, throttle: 0.8, assist: 'manual' };
    expect(fly(initialState(), input, 3)).toEqual(fly(initialState(), input, 3));
  });

  it('rolls the lift vector about the path, and shows the nose above the path when pulling', () => {
    const s = fly(initialState(), { pitch: 0, roll: 1, throttle: 0.6 }, 1);
    expect(Math.abs(s.fy)).toBeLessThan(0.06); // the path barely moves in one second of rolling
    expect(Math.abs(pathAttitude(s).roll)).toBeGreaterThan(2); // a full second at 3 rad/s
    const pulled = fly(makeState({ speed: 300 }), { pitch: 1, roll: 0, throttle: 1 }, 1);
    expect(pulled.alpha).toBeGreaterThan(0.1);
    expect(attitude(pulled).pitch).toBeGreaterThan(pathAttitude(pulled).pitch); // nose above the flight path
    const b = bodyBasis(pulled);
    expect(norm(b.forward.x, b.forward.y, b.forward.z)).toBeCloseTo(1, 6);
  });
});

describe('flight model: full attitude', () => {
  it('flies a loop: over the top, inverted, heading reversed', () => {
    let reversed = false;
    let maxClimb = 0;
    fly(makeState({ speed: 300 }), { pitch: 1, roll: 0, throttle: 1 }, 20, F47_GAME, (s) => {
      maxClimb = Math.max(maxClimb, s.fy);
      if (s.fz > 0.5 && s.uy < 0) reversed = true; // heading south with the canopy toward the ground
    });
    expect(maxClimb).toBeGreaterThan(0.99); // went through the vertical
    expect(reversed).toBe(true);
  });

  it('keeps the attitude vectors orthonormal through violent manoeuvres', () => {
    const s = fly(makeState({ speed: 280 }), (t) => ({ pitch: Math.sin(t * 2.1), roll: Math.cos(t * 1.3), throttle: 1, assist: 'manual' }), 40);
    expect(norm(s.fx, s.fy, s.fz)).toBeCloseTo(1, 6);
    expect(norm(s.ux, s.uy, s.uz)).toBeCloseTo(1, 6);
    expect(s.fx * s.ux + s.fy * s.uy + s.fz * s.uz).toBeCloseTo(0, 6);
  });

  it('builds states from angles consistently', () => {
    const s = makeState({ heading: Math.PI / 2, pitch: 0.2, roll: 0.5 });
    const a = pathAttitude(s);
    expect(a.heading).toBeCloseTo(Math.PI / 2, 6);
    expect(a.pitch).toBeCloseTo(0.2, 6);
    expect(a.roll).toBeCloseTo(0.5, 6);
  });
});

describe('flight model: assist levels', () => {
  it('assisted auto-trim holds the climb angle in a 60 degree bank; standard sinks', () => {
    const banked = makeState({ roll: Math.PI / 3 });
    const assisted = fly(banked, neutral(1, 'assisted'), 6);
    const standard = fly(banked, neutral(1, 'standard'), 6);
    expect(Math.abs(assisted.y - 3000)).toBeLessThan(20);
    expect(standard.y).toBeLessThan(2950);
    expect(pathAttitude(assisted).heading).toBeGreaterThan(0.1); // and it is turning
  });

  it('assisted mode cannot stall, even slow with the stick fully back', () => {
    let maxAlpha = 0;
    let stalled = false;
    fly(makeState({ speed: 100 }), { pitch: 1, roll: 0, throttle: 0.3, assist: 'assisted' }, 20, F47_GAME, (s) => {
      maxAlpha = Math.max(maxAlpha, Math.abs(s.alpha));
      stalled ||= s.stalled;
    });
    expect(stalled).toBe(false);
    expect(maxAlpha).toBeLessThan(F47_GAME.alphaStall);
  });

  it('standard mode also limits the angle of attack', () => {
    let stalled = false;
    fly(makeState({ speed: 100 }), { pitch: 1, roll: 0, throttle: 0.3, assist: 'standard' }, 15, F47_GAME, (s) => (stalled ||= s.stalled));
    expect(stalled).toBe(false);
  });

  it('manual mode stalls when pulled hard and slow, losing lift and gaining drag', () => {
    let stalledAt = -1;
    let t = 0;
    const s = fly(makeState({ speed: 100 }), { pitch: 1, roll: 0, throttle: 0.3, assist: 'manual' }, 6, F47_GAME, (st) => {
      t += DT;
      if (st.stalled && stalledAt < 0) stalledAt = t;
    });
    expect(stalledAt).toBeGreaterThan(0);
    expect(s.stalled).toBe(true);
    expect(s.gLoad).toBeLessThan(1.3); // an assisted jet would pull more than 2 G here
  });

  it('manual mode recovers from a stall when the pilot pushes', () => {
    const s = fly(makeState({ speed: 120 }), (t) => ({ pitch: t < 3 ? 1 : -0.5, roll: 0, throttle: 0.3, assist: 'manual' }), 6);
    expect(s.stalled).toBe(false);
  });
});

describe('flight model: thrust vectoring', () => {
  const pull: FlightInput = { pitch: 1, roll: 0, throttle: 1, assist: 'manual' };

  it('an agile jet points the nose far past the stall angle; a conventional one cannot', () => {
    let maxF47 = 0;
    let maxJ50 = 0;
    fly(makeState({ speed: 150 }), pull, 6, F47_GAME, (s) => (maxF47 = Math.max(maxF47, s.alpha)));
    fly(makeState({ speed: 150 }), pull, 6, J50_GAME, (s) => (maxJ50 = Math.max(maxJ50, s.alpha)));
    expect(maxF47).toBeLessThan(0.7);
    expect(maxJ50).toBeGreaterThan(1.2); // beyond 70 degrees
  });

  it('post-stall pointing costs energy', () => {
    const s = fly(makeState({ speed: 150 }), pull, 6, J50_GAME);
    expect(s.speed).toBeLessThan(100);
  });
});
