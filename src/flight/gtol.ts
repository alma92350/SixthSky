/**
 * The pilot's body under G (FR-04). Pure and deterministic. Sustained high G builds `stress`: vision greys, then
 * tunnels, then blacks out; easing off lets it recover, slowly after a blackout. Negative G builds red-out.
 * Gameplay values. The player keeps control; this is a visual and audio effect, not a control loss.
 */
export interface GBody {
  stress: number; // 0..1.2; 1 = blackout
  blackout: boolean; // latched until stress falls below RECOVER
  red: number; // 0..1 red-out
}

export const G_ONSET = 5; // G at which stress starts to build
export const RECOVER = 0.45; // stress needed to come back from a blackout

export const restBody = (): GBody => ({ stress: 0, blackout: false, red: 0 });

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

export function stepBody(b: GBody, g: number, dt: number): GBody {
  let stress = b.stress;
  if (g > G_ONSET) stress += ((g - G_ONSET) / 4) * 0.5 * dt; // 9 G: about 2 s to blackout
  else stress -= (g < G_ONSET - 1 ? 0.35 : 0.1) * dt; // below 4 G recovery is quicker
  stress = clamp(stress, 0, 1.2);
  const blackout = b.blackout ? stress > RECOVER : stress >= 1;
  const red = clamp(b.red + (g < -1.5 ? 0.6 : -0.5) * dt, 0, 1);
  return { stress, blackout, red };
}

export interface GView {
  grey: number; // 0..1 tunnel vision
  black: number; // 0..1 black overlay
  red: number;
}

export function viewOf(b: GBody): GView {
  return {
    grey: clamp(b.stress / 0.8, 0, 1),
    black: b.blackout ? 1 : clamp((b.stress - 0.8) / 0.2, 0, 0.9),
    red: b.red,
  };
}
