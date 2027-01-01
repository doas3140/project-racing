export const GRAVITY = 9.81

/** Weight of one cubic meter of air. Cold air is thicker than warm air. */
export const airDensity = (celsius: number) => 1.2 * 293 / (273 + celsius)

/** Force of the air on something moving through it. Works for drag and for downforce. */
export const airForce = (density: number, size: number, speed: number) => 0.5 * density * size * speed * Math.abs(speed)
