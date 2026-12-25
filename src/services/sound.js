// Efectos breves generados en el navegador; no requieren archivos externos.
let context;

export function playSound(kind) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    context ||= new AudioContextClass();
    if (context.state === 'suspended') context.resume().catch(() => {});
    const settings = {
      tap: { frequency: 620, end: 460, duration: .065, volume: .035 },
      tick: { frequency: 660, end: 660, duration: .12, volume: .045 },
      last: { frequency: 850, end: 850, duration: .16, volume: .05 },
      finish: { frequency: 560, end: 1050, duration: .35, volume: .055 },
    };
    const sound = settings[kind] || settings.tap;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(sound.frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(sound.end, now + sound.duration);
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(sound.volume, now + .012);
    gain.gain.exponentialRampToValueAtTime(.0001, now + sound.duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + sound.duration + .01);
  } catch {
    // El juego sigue funcionando si el dispositivo no permite reproducir audio.
  }
}
