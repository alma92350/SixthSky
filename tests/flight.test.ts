import { availableG, commandedG, initialState, step, type FlightInput, type FlightState } from '../src/flight/model';

const fly = (s: FlightState, input: FlightInput, seconds: number, dt = 1 / 60): FlightState => {
  let st = s;
  for (let t = 0; t < seconds; t += dt) st = step(st, input, dt);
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
