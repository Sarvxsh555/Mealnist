/**
 * Audio engine. Nothing plays until the visitor presses WAKE HIM (a user
 * gesture), so browsers' autoplay rules are respected by design.
 *
 * - Sampled cues (roar, growl) are fetched lazily and decoded once. If a file
 *   is missing or fails to decode, the cue is silently skipped: the film keeps
 *   running on its visual timeline.
 * - Studio room tone, whooshes and the sub "impact" are synthesised, so there
 *   are no extra files to license or download.
 */

type Cue = "roar" | "growl";
type Listener = (muted: boolean) => void;

const CUE_URLS: Record<Cue, string> = {
  roar: "/assets/audio/roar.mp3",
  growl: "/assets/audio/growl.mp3",
};

const MUTE_KEY = "melanist:muted";

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private buffers = new Map<Cue, AudioBuffer | null>();
  private loading = new Map<Cue, Promise<AudioBuffer | null>>();
  private ambience: { stop: () => void } | null = null;
  private listeners = new Set<Listener>();
  private _muted = false;

  constructor() {
    try {
      this._muted = localStorage.getItem(MUTE_KEY) === "1";
    } catch {
      /* storage unavailable: default unmuted */
    }
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", () => {
        if (!this.ctx) return;
        if (document.hidden) void this.ctx.suspend();
        else void this.ctx.resume();
      });
    }
  }

  get muted() {
    return this._muted;
  }

  get supported() {
    return typeof window !== "undefined" && ("AudioContext" in window || "webkitAudioContext" in window);
  }

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  setMuted(m: boolean) {
    this._muted = m;
    try {
      localStorage.setItem(MUTE_KEY, m ? "1" : "0");
    } catch {
      /* ignore */
    }
    if (this.master && this.ctx) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, 0.08);
    }
    this.listeners.forEach((l) => l(m));
  }

  toggle() {
    this.setMuted(!this._muted);
  }

  /** Must be called from inside a user gesture handler. */
  unlock() {
    if (!this.supported) return;
    if (!this.ctx) {
      const Ctor: typeof AudioContext =
        window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = this._muted ? 0 : 1;
      // gentle glue compression so the roar never clips on laptop speakers
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 3;
      this.master.connect(comp).connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    void this.preload();
  }

  preload() {
    return Promise.all((Object.keys(CUE_URLS) as Cue[]).map((c) => this.load(c)));
  }

  private load(cue: Cue): Promise<AudioBuffer | null> {
    if (!this.ctx) return Promise.resolve(null);
    const existing = this.loading.get(cue);
    if (existing) return existing;
    const ctx = this.ctx;
    const p = fetch(CUE_URLS[cue])
      .then((r) => {
        if (!r.ok) throw new Error(`${cue}: HTTP ${r.status}`);
        return r.arrayBuffer();
      })
      .then((ab) => ctx.decodeAudioData(ab))
      .then((buf) => {
        this.buffers.set(cue, buf);
        return buf;
      })
      .catch((err) => {
        console.info(`[audio] ${cue} unavailable, continuing silently.`, err instanceof Error ? err.message : err);
        this.buffers.set(cue, null);
        return null;
      });
    this.loading.set(cue, p);
    return p;
  }

  async play(cue: Cue, gain = 1) {
    if (!this.ctx || !this.master) return;
    const buf = this.buffers.get(cue) ?? (await this.load(cue));
    if (!buf || !this.ctx || !this.master) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const g = this.ctx.createGain();
    g.gain.value = gain;
    src.connect(g).connect(this.master);
    src.start();
  }

  /** Low sub-bass hit, felt more than heard. */
  impact(strength = 1) {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(92, t);
    osc.frequency.exponentialRampToValueAtTime(28, t + 0.9);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.55 * strength, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + 1.5);
  }

  /** Filtered-noise whoosh for scene transitions. */
  whoosh(duration = 0.9, level = 0.22) {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer(duration + 0.1);
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(260, t);
    bp.frequency.exponentialRampToValueAtTime(2400, t + duration * 0.55);
    bp.frequency.exponentialRampToValueAtTime(500, t + duration);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level, t + duration * 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.connect(bp).connect(g).connect(this.master);
    src.start(t);
    src.stop(t + duration + 0.05);
  }

  /** Studio room tone: brown noise + a slow, breathing 41 Hz drone. */
  startAmbience() {
    if (!this.ctx || !this.master || this.ambience) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(0.5, t + 3);
    out.connect(this.master);

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer(4, true);
    noise.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 220;
    const ng = ctx.createGain();
    ng.gain.value = 0.18;
    noise.connect(lp).connect(ng).connect(out);

    const drone = ctx.createOscillator();
    drone.frequency.value = 41;
    const dg = ctx.createGain();
    dg.gain.value = 0.09;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.18; // ~ a slow breath
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.05;
    lfo.connect(lfoGain).connect(dg.gain);
    drone.connect(dg).connect(out);

    noise.start();
    drone.start();
    lfo.start();
    this.ambience = {
      stop: () => {
        const now = ctx.currentTime;
        out.gain.cancelScheduledValues(now);
        out.gain.setTargetAtTime(0.0001, now, 0.6);
        window.setTimeout(() => {
          noise.stop();
          drone.stop();
          lfo.stop();
          out.disconnect();
        }, 3000);
      },
    };
  }

  stopAmbience() {
    this.ambience?.stop();
    this.ambience = null;
  }

  private noiseCache = new Map<string, AudioBuffer>();
  private noiseBuffer(seconds: number, brown = false): AudioBuffer {
    const ctx = this.ctx!;
    const key = `${seconds}:${brown}`;
    const hit = this.noiseCache.get(key);
    if (hit) return hit;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (brown) {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      } else d[i] = w;
    }
    this.noiseCache.set(key, buf);
    return buf;
  }
}

export const audio = new AudioEngine();
