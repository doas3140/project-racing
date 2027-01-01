export function ramp(param: AudioParam, value: number, time: number, glide = 0.035) {
  param.setTargetAtTime(value, time, glide)
}

export function volume(context: AudioContext, output: AudioNode) {
  const node = context.createGain()
  node.gain.value = 0
  node.connect(output)
  return node
}

// A shared bed of white noise. For fire, leave irregular gaps between little bursts.
export function noise(context: AudioContext, fire = false) {
  const buffer = context.createBuffer(1, context.sampleRate * 3, context.sampleRate)
  const data = buffer.getChannelData(0)
  let level = 1
  for (let i = 0; i < data.length; i++) {
    if (fire) level = Math.random() < 24 / context.sampleRate ? Math.random() : level * 0.993
    data[i] = (2 * Math.random() - 1) * level
  }
  return buffer
}

export function hiss(context: AudioContext, output: AudioNode, buffer: AudioBuffer, hz: number, q = 0.8) {
  const source = context.createBufferSource(), filter = context.createBiquadFilter(), level = volume(context, output)
  source.buffer = buffer
  source.loop = true
  filter.type = 'bandpass'
  filter.frequency.value = hz
  filter.Q.value = q
  source.connect(filter).connect(level)
  source.start(0, Math.random() * buffer.duration)
  return { gain: level.gain, frequency: filter.frequency }
}
