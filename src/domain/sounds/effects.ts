import { volume } from './audio.ts'

function envelope(context: AudioContext, output: AudioNode, at: number, peak: number, seconds: number) {
  const level = volume(context, output)
  level.gain.setValueAtTime(0, at)
  level.gain.linearRampToValueAtTime(peak, at + 0.008)
  level.gain.exponentialRampToValueAtTime(0.0001, at + seconds)
  level.gain.linearRampToValueAtTime(0, at + seconds + 0.01)
  return level
}

export function tone(context: AudioContext, output: AudioNode, at: number, hz: number, seconds: number, peak: number, end = hz) {
  const source = context.createOscillator()
  source.frequency.setValueAtTime(hz, at)
  source.frequency.exponentialRampToValueAtTime(end, at + seconds)
  source.connect(envelope(context, output, at, peak, seconds))
  source.start(at)
  source.stop(at + seconds + 0.02)
}

export function explosion(context: AudioContext, output: AudioNode, buffer: AudioBuffer, time: number) {
  tone(context, output, time, 145, 0.65, 0.38, 32)
  const blast = context.createBufferSource(), filter = context.createBiquadFilter()
  blast.buffer = buffer
  filter.frequency.setValueAtTime(4200, time)
  filter.frequency.exponentialRampToValueAtTime(180, time + 0.7)
  blast.connect(filter).connect(envelope(context, output, time, 0.85, 1.6))
  blast.start(time)
  blast.stop(time + 1.65)
}
