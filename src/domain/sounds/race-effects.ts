import type { Cue } from './race-cues.ts'

const wave = (cycles: number) => Math.sin(2 * Math.PI * cycles)

// Make the little sounds once. Even a whole grandstand takes one source to play.
function clips(context: AudioContext, white: AudioBuffer) {
  const noise = white.getChannelData(0)
  function clip(seconds: number, sample: (t: number, air: number) => number, rate = 24000) {
    const buffer = context.createBuffer(1, Math.ceil(seconds * rate), rate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      const t = i / rate
      data[i] = sample(t, noise[i]) * Math.min(1, t * 850, (seconds - t) * 150)
    }
    return buffer
  }

  function bells(notes: number[], step: number, level: number) {
    return clip(step * (notes.length - 1) + 0.38, t => {
      const i = Math.min(notes.length - 1, Math.floor(t / step)), age = t - i * step
      const ring = i === notes.length - 1 ? 0.38 : step
      const phase = notes[i] * age
      return level * (wave(phase) + 0.22 * wave(2 * phase)) * Math.min(1, age * 250, (ring - age) * 100) * Math.exp(-4 * age / ring)
    })
  }

  function crowd(cheer: boolean) {
    let breath = 0
    return clip(1.05, (t, air) => {
      breath += 0.24 * (air - breath)
      let voices = 0
      for (let i = 1; i <= 16; i++) {
        const pitch = (cheer ? 290 : 175) + i * 7.3
        const phase = i * i * 0.31 + pitch * t * (1 + (cheer ? 0.18 : -0.22) * t) + 0.18 * wave((3 + i / 7) * t)
        voices += wave(phase) + 0.55 * wave(2 * phase)
      }
      // Loud enough to hear over two engines
      return (cheer ? 2 : 3) * (0.008 * voices + (cheer ? 0.16 : 0.08) * breath) * Math.min(1, t * 6) * (1 - t / 1.05)
    }, 12000)
  }

  return {
    bang: clip(0.28, (t, air) => 0.52 * air * Math.exp(-29 * t) + 0.21 * wave(210 * t - 340 * t * t) * Math.exp(-20 * t)),
    flap: clip(0.095, (t, air) => (0.12 * wave(162 * t - 620 * t * t) + 0.04 * air) * Math.exp(-38 * t)),
    tick: clip(0.04, t => 0.13 * wave(1280 * t) * Math.exp(-115 * t)),
    gun: clip(0.29, (t, air) => {
      const rattle = Math.exp(-140 * (t % 0.034))
      return (0.15 * air + 0.1 * wave(245 * t + 125 * t * t)) * (0.22 + rattle)
    }),
    crash: clip(0.55, (t, air) => {
      const metal = wave(326 * t) + wave(503 * t) + wave(1178 * t)
      const skid = wave(1260 * t - 580 * t * t + 0.34 * wave(23 * t))
      return 0.29 * air * Math.exp(-23 * t) + 0.052 * metal * Math.exp(-14 * t) + 0.043 * skid * (1 - t / 0.55)
    }),
    oh: crowd(false), cheer: crowd(true),
    go: bells([640, 960], 0.075, 0.13),
    first: bells([587, 740, 880, 1175], 0.095, 0.12),
    second: bells([440, 587], 0.095, 0.075),
    green: bells([392, 784, 1568], 0.075, 0.17),
    overtime: bells([494, 370, 494], 0.15, 0.14),
  }
}

export function raceEffects(context: AudioContext, white: AudioBuffer) {
  const sounds = clips(context, white), playing = new Set<AudioBufferSourceNode>()
  function play({ sound, level = 1, rate = 1 }: Cue, output: AudioNode, time: number) {
    const source = context.createBufferSource()
    source.buffer = sounds[sound]
    source.playbackRate.value = rate
    if (level === 1) source.connect(output)
    else {
      const gain = context.createGain()
      gain.gain.value = level
      source.connect(gain).connect(output)
    }
    playing.add(source)
    source.onended = () => playing.delete(source)
    source.start(time)
    source.stop(time + source.buffer.duration / rate)
  }
  function stop() {
    for (const source of playing) source.stop()
    playing.clear()
  }
  return { play, stop }
}
