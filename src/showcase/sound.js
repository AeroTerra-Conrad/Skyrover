// The graph is created only by an explicit sound-on gesture.
let ctx, out, bus, tail, air, strings, glass
let enabled = false, beat = 0, next = 0, ticker, sleepTimer, lastCue = -10
const bars = [
  [38, 57, 61, 64], [35, 54, 57, 62], [31, 54, 59, 62], [33, 52, 59, 62],
  [38, 54, 61, 64], [35, 54, 62, 64], [31, 57, 59, 66], [33, 52, 57, 64]
]
const melody = [76, 73, 69, 71, 74, 78, 73, 69]
const pitch = n => 440 * 2 ** ((n - 69) / 12)
const audible = () => enabled && !document.hidden

function noise(seconds, channels, reverb) {
  const b = ctx.createBuffer(channels, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate)
  for (let c = 0; c < channels; ++c) {
    const a = b.getChannelData(c)
    for (let i = 0; i < a.length; ++i) {
      const t = i / a.length
      a[i] = (Math.random() * 2 - 1) * (reverb ? Math.min(1, t * 90) * (1 - t) ** 4 : 1)
    }
  }
  return b
}

function init() {
  const Audio = window.AudioContext || Reflect.get(window, 'webkitAudioContext')
  if (!Audio) throw new Error('Web Audio unavailable')
  ctx = new Audio({ latencyHint: 'playback' })
  out = ctx.createGain()
  out.gain.value = 0
  out.connect(ctx.destination)
  bus = ctx.createGain()
  bus.connect(out)
  const space = ctx.createConvolver()
  space.buffer = noise(3.8, 2, true)
  tail = ctx.createGain()
  tail.gain.value = 0.34
  bus.connect(space).connect(tail).connect(out)
  const wave = weights => ctx.createPeriodicWave(new Float32Array(weights.length), new Float32Array(weights))
  strings = wave([0, 1, .31, .16, .06, .035, .012])
  glass = wave([0, 1, .12, .035, .09])
  air = noise(2, 1, false)
  document.addEventListener('visibilitychange', () => reconcile().catch(() => {}))
}

// Slow attacks and slightly different tuning on either side of the stereo image.
function voice(note, at, attack, hold, release, level, pan, cents, timbre = strings) {
  const osc = ctx.createOscillator()
  const env = ctx.createGain(), side = ctx.createStereoPanner()
  osc.setPeriodicWave(timbre)
  osc.frequency.value = pitch(note)
  osc.detune.value = cents
  side.pan.value = pan
  const peak = at + attack, end = peak + hold + release
  env.gain.setValueAtTime(0, at)
  env.gain.linearRampToValueAtTime(level, peak)
  env.gain.linearRampToValueAtTime(level * .82, peak + hold)
  env.gain.exponentialRampToValueAtTime(.0001, end)
  env.gain.linearRampToValueAtTime(0, end + .05)
  osc.connect(env).connect(side).connect(bus)
  osc.start(at)
  osc.stop(end + .06)
}

// One two-second pulse is scheduled at a time. A long frame never queues old notes.
function compose() {
  if (!audible() || ctx.state !== 'running') return
  const now = ctx.currentTime
  if (next < now) next = now + .04
  if (next > now + .5) return
  const bar = Math.floor(beat / 4) % bars.length
  if (beat % 4 === 0) {
    bars[bar].forEach((n, i) => {
      const t = next + i * .15
      if (!i) voice(n, t, 1.9, 5.4, 6.5, .19, 0, 0)
      else for (const s of [-1, 1]) {
        voice(n, t + s * .021, 2.5 + i * .27, 4.4, 9.7, .102 - .012 * i,
          s * (.28 + .13 * i), s * (2.1 + i * .71))
      }
    })
  }
  if (beat % 4 === 2) {
    voice(melody[bar], next, .31, .2, 6.8, .062, bar % 2 ? -.38 : .35, 0, glass)
  } else if (beat % 8 === 3) {
    voice(melody[bar + 1], next, .68, .18, 6.5, .044, -.26, -3, glass)
  }
  next += 2
  beat = (beat + 1) % 32
}

async function reconcile() {
  clearTimeout(sleepTimer)
  clearInterval(ticker)
  if (!audible()) {
    out.gain.setTargetAtTime(0, ctx.currentTime, .055)
    sleepTimer = setTimeout(() => {
      if (!audible() && ctx.state === 'running') ctx.suspend().catch(() => {})
    }, 390)
    return
  }
  await ctx.resume()
  if (!audible()) return
  out.gain.setTargetAtTime(.18, ctx.currentTime, .32)
  clearInterval(ticker)
  compose()
  ticker = setInterval(compose, 240)
}

export async function setSound(on) {
  if (on && !ctx) init()
  enabled = Boolean(on)
  if (ctx) await reconcile()
  return enabled
}

export function cue(mode) {
  if (!ctx || !audible() || ctx.state !== 'running') return
  const now = ctx.currentTime
  if (now - lastCue < .32) return
  lastCue = now
  const [start, end, note] = [[240, 1250, 69], [890, 165, 50], [180, 470, 57]][mode] || [320, 590, 62]
  const wind = ctx.createBufferSource(), filter = ctx.createBiquadFilter()
  const env = ctx.createGain(), pan = ctx.createStereoPanner()
  wind.buffer = air
  filter.type = 'bandpass'
  filter.Q.value = .74
  filter.frequency.setValueAtTime(start, now)
  filter.frequency.exponentialRampToValueAtTime(end, now + 1.55)
  pan.pan.setValueAtTime(-.6, now)
  pan.pan.linearRampToValueAtTime(.6, now + 1.5)
  env.gain.setValueAtTime(0, now)
  env.gain.linearRampToValueAtTime(.23, now + .42)
  env.gain.exponentialRampToValueAtTime(.0001, now + 1.92)
  wind.connect(filter).connect(env).connect(pan).connect(bus)
  wind.start(now)
  wind.stop(now + 2)
  voice(note, now + .07, .55, .05, 3.3, .064, .1, 0, glass)
}
