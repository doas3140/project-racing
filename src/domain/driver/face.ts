import type { Driver } from './driver.ts'

const EYES = '<circle cx="38" cy="47" r="5.5" fill="#14162a"/><circle cx="62" cy="47" r="5.5" fill="#14162a"/><circle cx="40" cy="45" r="1.8" fill="#fff"/><circle cx="64" cy="45" r="1.8" fill="#fff"/>'
const FACES: Record<Driver, string> = {
  penguin: '<ellipse cx="50" cy="52" rx="34" ry="34" fill="#1f2740"/><path d="M50 40c-5-9-24-8-24 9 0 20 13 29 24 29s24-9 24-29c0-17-19-18-24-9z" fill="#fbfaf6"/>' + EYES + '<ellipse cx="50" cy="59" rx="11" ry="6.5" fill="#ff8a1c"/><path d="M47 20q-1-11-8-13M52 20q1-9-1-15" stroke="#1f2740" stroke-width="4" fill="none" stroke-linecap="round"/>',
  'polar-bear': '<circle cx="24" cy="27" r="12" fill="#fbfaf6"/><circle cx="76" cy="27" r="12" fill="#fbfaf6"/><circle cx="24" cy="28" r="6" fill="#eba7ad"/><circle cx="76" cy="28" r="6" fill="#eba7ad"/><ellipse cx="50" cy="54" rx="35" ry="33" fill="#fbfaf6"/><ellipse cx="50" cy="65" rx="15" ry="12" fill="#eee5d4"/>' + EYES + '<ellipse cx="50" cy="60" rx="7" ry="5" fill="#14162a"/>',
}

/** A small round picture of the driver for the screen. */
export const face = (driver: Driver, color: string) =>
  '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="' + color + '" stroke="#1f2740" stroke-width="7"/>' + FACES[driver] + '</svg>'
