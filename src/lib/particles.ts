/**
 * Atmospheric dust caught in the studio key light. Canvas 2D, no WebGL:
 * ~40–80 soft motes is cheaper and looks better than a 3D scene for this.
 * Pauses itself when off-screen or when the tab is hidden.
 */
interface Mote {
  x: number;
  y: number;
  z: number; // depth 0.2 (far) … 1 (near)
  vx: number;
  vy: number;
  r: number;
  a: number;
  life: number;
}

export class DustField {
  private ctx: CanvasRenderingContext2D;
  private motes: Mote[] = [];
  private raf = 0;
  private running = false;
  private visible = true;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private intensity = 0.6;
  private io: IntersectionObserver;
  private ro: ResizeObserver;
  private last = 0;
  private onVis = () => this.sync();

  constructor(private canvas: HTMLCanvasElement, count = 64) {
    this.ctx = canvas.getContext("2d")!;
    this.resize();
    for (let i = 0; i < count; i++) this.motes.push(this.spawn(true));
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      this.sync();
    });
    this.io.observe(canvas);
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    document.addEventListener("visibilitychange", this.onVis);
  }

  private resize() {
    const r = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.w = Math.max(1, r.width);
    this.h = Math.max(1, r.height);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  private spawn(anywhere = false): Mote {
    const z = 0.2 + Math.random() * 0.8;
    return {
      x: Math.random() * this.w,
      y: anywhere ? Math.random() * this.h : this.h + 10,
      z,
      vx: (Math.random() - 0.5) * 6 * z,
      vy: -(3 + Math.random() * 9) * z,
      r: 0.6 + z * 2.2,
      a: 0.15 + Math.random() * 0.5,
      life: 1,
    };
  }

  setIntensity(v: number) {
    this.intensity = v;
  }

  /** Motes blown toward the lens, e.g. on the roar. */
  burst(cx = 0.5, cy = 0.45, n = 70) {
    for (let i = 0; i < n; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = 80 + Math.random() * 380;
      const z = 0.5 + Math.random() * 0.5;
      this.motes.push({
        x: this.w * cx + (Math.random() - 0.5) * 40,
        y: this.h * cy + (Math.random() - 0.5) * 40,
        z,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp * 0.7,
        r: 0.8 + Math.random() * 2.6,
        a: 0.35 + Math.random() * 0.5,
        life: 1.6 + Math.random(),
      });
    }
  }

  start() {
    this.running = true;
    this.sync();
  }

  stop() {
    this.running = false;
    this.sync();
  }

  private sync() {
    const should = this.running && this.visible && !document.hidden;
    if (should && !this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.frame);
    } else if (!should && this.raf) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
  }

  private frame = (now: number) => {
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    const { ctx, w, h } = this;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    for (let i = this.motes.length - 1; i >= 0; i--) {
      const m = this.motes[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      // burst motes decelerate and fade; ambient motes wander
      if (m.life !== 1) {
        m.vx *= 0.96;
        m.vy *= 0.96;
        m.life -= dt;
        m.r *= 1 + dt * 0.9; // grow as they come at the lens
        if (m.life <= 0) {
          this.motes.splice(i, 1);
          continue;
        }
      } else {
        m.vx += (Math.random() - 0.5) * 2 * dt;
        if (m.y < -10 || m.x < -10 || m.x > w + 10) {
          this.motes[i] = this.spawn();
          continue;
        }
      }
      // brighter inside the key-light cone (upper-left → centre)
      const inLight = Math.max(0, 1 - Math.hypot(m.x / w - 0.35, m.y / h - 0.3) * 1.6);
      const alpha = m.a * (0.25 + inLight * 0.75) * this.intensity * Math.min(1, m.life);
      const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 2.4);
      g.addColorStop(0, `rgba(255, 226, 190, ${alpha})`);
      g.addColorStop(1, "rgba(255, 226, 190, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    this.raf = requestAnimationFrame(this.frame);
  };

  destroy() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.io.disconnect();
    this.ro.disconnect();
    document.removeEventListener("visibilitychange", this.onVis);
  }
}
