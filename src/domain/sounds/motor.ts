export interface MotorSound {
  /** How hard the motor works, from 0 to 1. */
  effort: number;
  /** The note of an idle motor, in Hz. */
  note: number;
}

export interface Motors {
  play(sounds: MotorSound[]): void;
  stop(): void;
}

/** Makes one motor sound per player. Browsers only allow sound after a key or button press. */
export function startMotors(players: number): Motors {
  const context = new AudioContext();
  const motors = Array.from({ length: players }, () => {
    const tone = context.createOscillator();
    const muffle = context.createBiquadFilter();
    const volume = context.createGain();
    tone.type = "sawtooth";
    muffle.type = "lowpass";
    muffle.frequency.value = 500;
    volume.gain.value = 0;
    tone.connect(muffle).connect(volume).connect(context.destination);
    tone.start();
    return { tone, muffle, volume };
  });
  return {
    play(sounds) {
      if (context.state === "suspended") void context.resume();
      motors.forEach(({ tone, muffle, volume }, i) => {
        const sound = sounds[i];
        const now = context.currentTime;
        volume.gain.setTargetAtTime(sound ? 0.02 + sound.effort * 0.025 : 0, now, 0.08);
        if (!sound) return;
        tone.frequency.setTargetAtTime(sound.note * (1 + sound.effort * 2.4), now, 0.06);
        muffle.frequency.setTargetAtTime(350 + sound.effort * 1400, now, 0.06);
      });
    },
    stop: () => void context.close(),
  };
}
