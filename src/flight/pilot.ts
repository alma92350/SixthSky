/**
 * The pilot's body under G (FR-04). Pure and deterministic, so it runs inside the shared fight step:
 * the bot and (later) remote players live by the same limits as the player.
 *
 * `strain` builds while G stays above the pilot's tolerance and drains below it. Vision greys out, then
 * narrows to a tunnel; at full strain the pilot blacks out (G-LOC) and is out of the fight for a few
 * seconds: the stick goes limp. Tunnel vision is the warning, so a player can feel G-LOC coming and ease
 * off. Negative G builds a separate red-out. Long fights at high G add fatigue, which lowers tolerance.
 * All numbers are gameplay values.
 */

export interface PilotBody {
  strain: number; // 0..1: positive-G load on the pilot; 1 = blackout
  redStrain: number; // 0..1: negative-G load
  fatigue: number; // 0..1: from long periods above 6 G; lowers tolerance
  gloc: number; // s of G-induced loss of consciousness left (0 = awake)
  recovery: number; // s of vision returning after a G-LOC
}

export const BODY = {
  tolerance: 5, // G the pilot can hold indefinitely (with straining), fresh
  fatigueTolerance: 1, // G of tolerance lost at full fatigue
  buildPerG: 1 / 16, // strain per second per G above tolerance (9 G fresh: about 4 s to G-LOC)
  drainAt1G: 0.25, // strain lost per second at 1 G (about 4 s from blackout edge to clear)
  glocTime: 3, // s unconscious
  recoveryTime: 1.5, // s of vision fading back in
  strainAfterGloc: 0.55,
  redOnset: 1.5, // negative G where red-out starts building
  redBuildPerG: 1 / 6,
  redDrain: 0.5,
  fatiguePerG: 0.004, // per second per G above 6
  fatigueDrain: 0.002,
};

export const freshPilot = (): PilotBody => ({ strain: 0, redStrain: 0, fatigue: 0, gloc: 0, recovery: 0 });

const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

/** G the pilot can hold indefinitely right now. */
export const toleranceOf = (b: PilotBody): number => BODY.tolerance - BODY.fatigueTolerance * b.fatigue;

export const isConscious = (b: PilotBody): boolean => b.gloc <= 0;

/** Advances the pilot's body one step at load factor `g`. */
export function stepPilot(b: PilotBody, g: number, dt: number): PilotBody {
  const tol = toleranceOf(b);
  let strain = b.strain;
  let gloc = Math.max(0, b.gloc - dt);
  let recovery = b.gloc > 0 && gloc === 0 ? BODY.recoveryTime : Math.max(0, b.recovery - dt);

  if (g > tol) strain += (g - tol) * BODY.buildPerG * dt;
  else strain -= BODY.drainAt1G * clamp01((tol - g) / (tol - 1)) * dt + 0.02 * dt;
  strain = clamp01(strain);
  if (strain >= 1 && gloc === 0 && b.gloc === 0) {
    gloc = BODY.glocTime;
    recovery = 0;
  }
  if (gloc > 0) strain = Math.min(strain, 1);
  if (b.gloc > 0 && gloc === 0) strain = Math.min(strain, BODY.strainAfterGloc);

  const redStrain = clamp01(g < -BODY.redOnset ? b.redStrain + (-g - BODY.redOnset) * BODY.redBuildPerG * dt : b.redStrain - BODY.redDrain * dt);
  const fatigue = clamp01(b.fatigue + (Math.max(0, g - 6) * BODY.fatiguePerG - BODY.fatigueDrain) * dt);
  return { strain, redStrain, fatigue, gloc, recovery };
}

export interface Vision {
  grey: number; // 0..1 loss of colour and brightness
  tunnel: number; // 0..1 narrowing of the field of view
  black: number; // 0..1 blackout (1 = nothing visible)
  red: number; // 0..1 red-out
  warning: boolean; // G-LOC risk: time to ease off
}

/** What the pilot sees, from the body state. */
export function visionOf(b: PilotBody): Vision {
  const grey = clamp01((b.strain - 0.25) / 0.45);
  const tunnel = clamp01((b.strain - 0.45) / 0.45);
  const black = b.gloc > 0 ? 1 : b.recovery > 0 ? b.recovery / BODY.recoveryTime : clamp01((b.strain - 0.9) / 0.1) * 0.85;
  return { grey, tunnel, black, red: clamp01(b.redStrain / 0.8), warning: b.strain > 0.7 && b.gloc <= 0 };
}
