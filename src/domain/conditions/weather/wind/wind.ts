/** The moving air in meters per second. It comes in gusts. */
export function airflow(wind: number, direction: number, seconds: number) {
  const gust = 0.75 + 0.25 * Math.sin(seconds * 0.9) * Math.sin(seconds * 0.37 + 1)
  const speed = wind / 100 * 24 * gust
  return { x: Math.sin(direction) * speed, z: Math.cos(direction) * speed }
}
