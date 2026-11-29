import { makeState } from '../src/flight/model';
import { situationPicture } from '../src/ui/situation';

describe('tactical situation display', () => {
  const me = makeState({ x: 0, z: 0, heading: 0 }); // flying north (-z)

  it('puts a contact straight ahead at the top and one to the east on the right', () => {
    const [ahead, east] = situationPicture(me, [
      { kind: 'enemy', pos: { x: 0, y: 3000, z: -10000 }, level: 'tracked' },
      { kind: 'drone', pos: { x: 5000, y: 3000, z: 0 } },
    ], 20000);
    expect(ahead).toMatchObject({ x: 0, y: 0.5, clipped: false, level: 'tracked' });
    expect(east!.x).toBeCloseTo(0.25, 9);
    expect(east!.y).toBeCloseTo(0, 9);
  });

  it('turns with the jet: heading east, a contact to the north is on the left', () => {
    const eastbound = makeState({ heading: Math.PI / 2 });
    const [north] = situationPicture(eastbound, [{ kind: 'enemy', pos: { x: 0, y: 3000, z: -10000 } }], 20000);
    expect(north!.x).toBeCloseTo(-0.5, 6);
    expect(north!.y).toBeCloseTo(0, 6);
  });

  it('pins contacts beyond the range to the edge, in the right direction', () => {
    const [far] = situationPicture(me, [{ kind: 'missile-in', pos: { x: 0, y: 3000, z: 90000 } }], 20000);
    expect(far).toMatchObject({ clipped: true });
    expect(far!.y).toBeCloseTo(-1, 9); // behind
  });
});
