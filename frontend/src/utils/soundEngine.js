let audioCtx = null

function getCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioCtx
}

export function resumeAudio() {
  return getCtx().resume()
}

// 🎯 Focus tone
export function playFocus(focus) {
  const ctx = getCtx()

  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = "sine"
  osc.frequency.value = 200 + focus * 3

  gain.gain.value = 0.05

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start()
  osc.stop(ctx.currentTime + 0.1)
}

// ⚡ Stress thunder
export function playStress() {
  const ctx = getCtx()

  const bufferSize = ctx.sampleRate
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)

  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1
  }

  const noise = ctx.createBufferSource()
  const gain = ctx.createGain()

  noise.buffer = buffer
  gain.gain.value = 0.2

  noise.connect(gain)
  gain.connect(ctx.destination)

  noise.start()
}

// 🌿 Calm ambient
export function playCalm() {
  const ctx = getCtx()

  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = "sine"
  osc.frequency.value = 120

  gain.gain.value = 0.03

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start()
  osc.stop(ctx.currentTime + 0.3)
}
