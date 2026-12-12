/**
 * Pure geometry. Every function takes lengths in one consistent unit and
 * returns volume in that unit cubed (feet in → cubic feet out).
 */

export function rectangularVolume(length: number, width: number, thickness: number): number {
  return length * width * thickness;
}

export function cylinderVolume(diameter: number, height: number): number {
  const radius = diameter / 2;
  return Math.PI * radius * radius * height;
}

/**
 * Stairs modeled as solid stacked blocks resting on grade.
 * Step i (1 = bottom) is a block `run` deep and `i × rise` tall, so the total is
 * width × run × rise × (1 + 2 + … + n) = width × run × rise × n(n + 1) / 2.
 * An optional top platform is a block `platformDepth` deep and `n × rise` tall.
 */
export function stepsVolume(
  count: number,
  rise: number,
  run: number,
  width: number,
  platformDepth = 0,
): number {
  const stairs = width * run * rise * ((count * (count + 1)) / 2);
  const platform = width * platformDepth * count * rise;
  return stairs + platform;
}
