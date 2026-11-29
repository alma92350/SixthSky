/**
 * Browser side of the peer-to-peer Duel (FR-14): one WebRTC data channel between two browsers, paired by
 * hand with text or QR codes. No signalling server. A public STUN server is asked only for each browser's own
 * public address (PRD: "free public STUN service only to discover their address"); on the same network,
 * play needs nothing outside the two devices. Strict networks that need a TURN relay are not covered yet.
 */
import { decode, encode, packCode, unpackCode, type NetMessage } from './protocol';

const ICE_SERVERS: RTCIceServer[] = [{ urls: 'stun:stun.l.google.com:19302' }];
const GATHER_TIMEOUT_MS = 3000;

export type LinkState = 'connecting' | 'open' | 'closed';

export class PeerLink {
  private channel: RTCDataChannel | null = null;
  onMessage: (m: NetMessage) => void = () => {};
  onState: (s: LinkState) => void = () => {};

  private constructor(private readonly pc: RTCPeerConnection) {
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'failed' || pc.connectionState === 'closed' || pc.connectionState === 'disconnected') this.onState('closed');
    };
  }

  /** Host: makes the invite code to show the friend. */
  static async host(): Promise<{ link: PeerLink; code: string }> {
    const link = new PeerLink(new RTCPeerConnection({ iceServers: ICE_SERVERS }));
    link.attach(link.pc.createDataChannel('duel', { ordered: true }));
    await link.pc.setLocalDescription(await link.pc.createOffer());
    await link.gathered();
    return { link, code: await packCode(link.pc.localDescription!) };
  }

  /** Host: takes the friend's reply code. */
  async accept(replyCode: string): Promise<boolean> {
    const desc = await unpackCode(replyCode);
    if (!desc || desc.type !== 'answer') return false;
    await this.pc.setRemoteDescription(desc);
    return true;
  }

  /** Guest: takes the invite code and makes the reply code to send back. */
  static async join(inviteCode: string): Promise<{ link: PeerLink; code: string } | null> {
    const desc = await unpackCode(inviteCode);
    if (!desc || desc.type !== 'offer') return null;
    const link = new PeerLink(new RTCPeerConnection({ iceServers: ICE_SERVERS }));
    link.pc.ondatachannel = (e) => link.attach(e.channel);
    await link.pc.setRemoteDescription(desc);
    await link.pc.setLocalDescription(await link.pc.createAnswer());
    await link.gathered();
    return { link, code: await packCode(link.pc.localDescription!) };
  }

  send(m: NetMessage): void {
    if (this.channel?.readyState === 'open') this.channel.send(encode(m));
  }

  close(): void {
    try {
      this.send({ t: 'bye' });
      this.channel?.close();
      this.pc.close();
    } catch {
      /* already closed */
    }
    this.onState('closed');
  }

  private attach(ch: RTCDataChannel): void {
    this.channel = ch;
    ch.onopen = () => this.onState('open');
    ch.onclose = () => this.onState('closed');
    ch.onmessage = (e) => {
      const m = typeof e.data === 'string' ? decode(e.data) : null;
      if (m) this.onMessage(m);
    };
  }

  /** Waits until the browser has listed its network addresses (or a few seconds, whichever comes first). */
  private gathered(): Promise<void> {
    if (this.pc.iceGatheringState === 'complete') return Promise.resolve();
    return new Promise((resolve) => {
      const done = () => {
        this.pc.removeEventListener('icegatheringstatechange', check);
        resolve();
      };
      const check = () => this.pc.iceGatheringState === 'complete' && done();
      this.pc.addEventListener('icegatheringstatechange', check);
      setTimeout(done, GATHER_TIMEOUT_MS);
    });
  }
}
