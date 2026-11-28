import {
  availableG,
  commandedG,
  F47_GAME,
  initialState,
  isStalled,
  J50_GAME,
  liftableG,
  liftCurve,
  step,
  trimAoa,
  type Airframe,
  type Assist,
  type FlightInput,
  type FlightState,
} from '../src/flight/model';

const fly = (s: FlightState, input: FlightInput, seconds: number, dt = 1 / 60, af: Airframe = F47_GAME, assist: Assist = 'standard'): FlightState => {
  let st = s;
  for (let t = 0; t < seconds; t += dt) st = step(st, input, dt, af, assist);
  return st;
};

const neutral = (throttle = 0.6): FlightInput => ({ pitch: 0, roll: 0, throttle });

describe('flight model', () => {
  it('holds altitude and heading in wings-level 1 G flight', () => {
    const s = fly(initialState(), neutral(), 10);
    expect(Math.abs(s.y - 3000)).toBeLessThan(1);
    expect(s.heading).toBeCloseTo(0, 5);
    expect(s.z).toBeLessThan(-2000); // flew north
  });

  it('turns right when banked right and pulling', () => {
    const banked = { ...initialState(), roll: Math.PI / 3 };
    const s = fly(banked, { pitch: 0.4, roll: 0, throttle: 1 }, 5);
    expect(s.heading).toBeGreaterThan(0.3);
    expect(s.heading).toBeLessThan(Math.PI);
  });

  it('sinks when banked hard with neutral stick', () => {
    const s = fly({ ...initialState(), roll: Math.PI / 3 }, neutral(1), 5);
    expect(s.y).toBeLessThan(3000);
  });

  it('accelerates with full throttle and bleeds speed in a hard pull', () => {
    expect(fly(initialState(), neutral(1), 10).speed).toBeGreaterThan(250);
    const bank = { ...initialState(), roll: 1.4 };
    expect(fly(bank, { pitch: 1, roll: 0, throttle: 0.3 }, 6).speed).toBeLessThan(250);
  });

  it('limits G by speed and structure', () => {
    expect(availableG(500)).toBe(9);
    expect(availableG(115)).toBeCloseTo(2.25, 2);
    expect(commandedG(0, 300)).toBe(1);
    expect(commandedG(1, 300)).toBe(9);
    expect(commandedG(-1, 300)).toBe(-3);
  });

  it('crashes into the ground and then stops updating', () => {
    const dive = { ...initialState(), y: 100, pitch: -1 };
    const s = fly(dive, neutral(), 5);
    expect(s.crashed).toBe(true);
    expect(step(s, neutral(), 1)).toBe(s);
  });

  it('is deterministic', () => {
    const input: FlightInput = { pitch: 0.3, roll: 0.2, throttle: 0.8 };
    expect(fly(initialState(), input, 3)).toEqual(fly(initialState(), input, 3));
  });
});

describe('angle of attack and stall', () => {
  it('flies 1 G at the trim AoA, higher when slower', () => {
    expect(initialState().aoa).toBeCloseTo(trimAoa(250), 9);
    expect(trimAoa(150)).toBeGreaterThan(trimAoa(250));
    expect(liftCurve(F47_GAME.aoaMax)).toBe(1);
    expect(liftCurve(F47_GAME.aoaMax + 0.5)).toBeLessThan(0.5);
  });

  it('standard: below stall speed the jet cannot hold 1 G, the nose drops and speed recovers it', () => {
    const slow = { ...initialState(), speed: 65, aoa: F47_GAME.aoaMax };
    expect(liftableG(65)).toBeLessThan(1);
    const early = fly(slow, neutral(0.6), 0.3);
    expect(isStalled(early)).toBe(true);
    expect(early.pitch).toBeLessThan(0);
    const later = fly(slow, neutral(0.6), 20);
    expect(later.crashed).toBe(false);
    expect(later.speed).toBeGreaterThan(120);
    expect(isStalled(later)).toBe(false);
  });

  it('assisted never exceeds 90% of the stall AoA, whatever the pilot does', () => {
    const cap = F47_GAME.aoaMax * 0.9;
    const stalledAt: string[] = [];
    for (const speed of [30, 60, 90, 150, 250, 450, 640]) {
      for (const pitch of [-1, 0, 1]) {
        for (const roll of [-1, 0, 1]) {
          for (const throttle of [0, 1]) {
            let st: FlightState = { ...initialState(), speed, aoa: Math.min(trimAoa(speed), cap), y: 20000 };
            for (let i = 0; i < 60 * 30; i++) {
              st = step(st, { pitch, roll, throttle }, 1 / 60, F47_GAME, 'assisted');
              if (st.aoa > cap + 1e-9 || isStalled(st)) {
                stalledAt.push(`v=${speed} p=${pitch} r=${roll} t=${throttle} @${i}`);
                break;
              }
            }
          }
        }
      }
    }
    expect(stalledAt).toEqual([]);
  });

  it('assisted auto-trim holds the flight path in a 60 degree bank with a neutral stick', () => {
    const s = fly({ ...initialState(), roll: Math.PI / 3 }, neutral(1), 5, 1 / 60, F47_GAME, 'assisted');
    expect(Math.abs(s.y - 3000)).toBeLessThan(30);
    expect(s.gLoad).toBeCloseTo(2, 0);
  });

  it('manual: yanking back slow is a deep stall with a wing drop; assisted is not', () => {
    const slow: FlightState = { ...initialState(), speed: 140, aoa: trimAoa(140), roll: 0.05 };
    const pull: FlightInput = { pitch: 1, roll: 0, throttle: 0.5 };
    const manual = fly(slow, pull, 2, 1 / 60, F47_GAME, 'manual');
    expect(manual.aoa).toBeGreaterThan(F47_GAME.aoaMax * 1.15);
    expect(isStalled(manual)).toBe(true);
    expect(Math.abs(manual.roll)).toBeGreaterThan(0.3);
    const assisted = fly(slow, pull, 2, 1 / 60, F47_GAME, 'assisted');
    expect(isStalled(assisted)).toBe(false);
    expect(Math.abs(assisted.roll)).toBeCloseTo(0.05, 6);
  });

  it('thrust vectoring keeps pitch authority and avoids the wing drop past the stall', () => {
    const slow: FlightState = { ...initialState(), speed: 140, aoa: trimAoa(140, J50_GAME), roll: 0.05 };
    const pull: FlightInput = { pitch: 1, roll: 0, throttle: 1 };
    const plain = fly(slow, pull, 1.5, 1 / 60, F47_GAME, 'manual');
    const vectored = fly(slow, pull, 1.5, 1 / 60, J50_GAME, 'manual');
    expect(vectored.gLoad).toBeGreaterThan(plain.gLoad);
    expect(vectored.pitch).toBeGreaterThan(plain.pitch);
    expect(Math.abs(vectored.roll)).toBeLessThan(Math.abs(plain.roll));
  });

  it('keeps the nose above the flight path when pulling: attitude = pitch + aoa', () => {
    const s = fly(initialState(), { pitch: 1, roll: 0, throttle: 1 }, 0.5);
    expect(s.aoa).toBeGreaterThan(trimAoa(250) * 2);
    expect(s.aoa).toBeLessThanOrEqual(F47_GAME.aoaMax);
  });
});
