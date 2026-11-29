import { makeState, RONIN, WARDEN } from '../src/flight/model';
import { applySnapshot, decode, encode, packCode, snapshotOf, trimSdp, unpackCode } from '../src/net/protocol';
import { createDuel, stepDuel } from '../src/sim/duel';
import { makeFighter, type Command } from '../src/sim/fighter';
import { RONIN_SENSORS, WARDEN_SENSORS } from '../src/sim/sensors';

const SDP = [
  'v=0',
  'o=- 4611731400430051336 2 IN IP4 127.0.0.1',
  's=-',
  't=0 0',
  'a=group:BUNDLE 0',
  'a=extmap-allow-mixed',
  'a=msid-semantic: WMS',
  'm=application 9 UDP/DTLS/SCTP webrtc-datachannel',
  'c=IN IP4 0.0.0.0',
  'a=candidate:1 1 udp 2113937151 192.168.1.20 54321 typ host generation 0',
  'a=ice-ufrag:abcd',
  'a=ice-pwd:0123456789abcdefghijklmn',
  'a=ice-options:trickle',
  'a=fingerprint:sha-256 AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99',
  'a=setup:actpass',
  'a=mid:0',
  'a=sctp-port:5000',
  'a=max-message-size:262144',
].join('\r\n') + '\r\n';

describe('pairing codes', () => {
  it('round-trip an offer, keeping every line a data channel needs', async () => {
    const code = await packCode({ type: 'offer', sdp: SDP });
    expect(code.startsWith('S6')).toBe(true);
    expect(code).toMatch(/^[A-Za-z0-9_-]+$/); // safe to paste, put in a QR code or a link
    const back = await unpackCode(code);
    expect(back?.type).toBe('offer');
    for (const line of ['a=candidate:1 1 udp', 'a=ice-ufrag:abcd', 'a=fingerprint:sha-256', 'a=setup:actpass', 'm=application']) expect(back?.sdp).toContain(line);
  });

  it('are shorter than the session description they carry', async () => {
    const code = await packCode({ type: 'answer', sdp: SDP });
    expect(code.length).toBeLessThan(SDP.length);
  });

  it('ignore spaces and line breaks from copy-paste, and refuse junk', async () => {
    const code = await packCode({ type: 'answer', sdp: SDP });
    const messy = code.slice(0, 20) + '\n  ' + code.slice(20);
    expect((await unpackCode(messy))?.type).toBe('answer');
    expect(await unpackCode('hello')).toBeNull();
    expect(await unpackCode('S6zAAAA')).toBeNull();
  });

  it('trimSdp drops media-only lines', () => {
    expect(trimSdp(SDP)).not.toContain('a=extmap-allow-mixed');
    expect(trimSdp(SDP)).toContain('a=sctp-port:5000');
  });
});

describe('messages and snapshots', () => {
  it('encode and decode messages, refusing junk', () => {
    const c: Command = { input: { pitch: 0.5, roll: -0.2, throttle: 0.8, assist: 'standard' }, fire: true, radar: false };
    expect(decode(encode({ t: 'cmd', c }))).toEqual({ t: 'cmd', c });
    expect(decode('not json')).toBeNull();
    expect(decode('42')).toBeNull();
  });

  it('a guest that applies the host’s snapshots sees the same fight', () => {
    const host = createDuel(1, makeFighter(makeState({ z: 8000 }), WARDEN, WARDEN_SENSORS), makeFighter(makeState({ z: -8000, heading: Math.PI }), RONIN, RONIN_SENSORS));
    const guest = createDuel(1, makeFighter(makeState(), WARDEN), makeFighter(makeState(), RONIN));
    const cmd: Command = { input: { pitch: 0.2, roll: 0.1, throttle: 0.9, assist: 'standard' }, fire: false, radar: true };
    for (let i = 0; i < 90; i++) {
      stepDuel(host, cmd, cmd, 1 / 30);
      const wire = decode(encode({ t: 'snap', s: snapshotOf(host) }));
      if (wire?.t === 'snap') applySnapshot(guest, wire.s);
    }
    expect(guest.a.state).toEqual(host.a.state);
    expect(guest.b.track.quality).toBeCloseTo(host.b.track.quality, 9);
    expect(guest.t).toBeCloseTo(host.t, 9);
  });
});
