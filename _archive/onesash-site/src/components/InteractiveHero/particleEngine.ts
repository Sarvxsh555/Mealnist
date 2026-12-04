export const PHILOSOPHY_WORDS = ["BUILD", "AUTOMATE", "INNOVATE", "SCALE"] as const;
export type PhilosophyWord = (typeof PHILOSOPHY_WORDS)[number];

export type EnginePhase =
  | "idle"
  | "emitting"
  | "exploring"
  | "forming"
  | "dissolving";

export interface HeroEngineSnapshot {
  phase: EnginePhase;
  activeWord: PhilosophyWord;
  wordIndex: number;
  activeParticleCount: number;
  connectionCount: number;
  chargeProgress: number; // 0 to 1
}

export interface Particle {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  ax: number;
  ay: number;
  targetX: number;
  targetY: number;
  hasTarget: boolean;
  age: number;
  maxLife: number;
  color: string;
  rgb: string;
  opacity: number;
  size: number;
  variation: number;
  dissolveDelay: number;
  isAmbient: boolean;
}

interface Point2D {
  x: number;
  y: number;
}

const PALETTE_SWATCHES = [
  { color: "#FAFAF7", rgb: "250, 250, 247" },
  { color: "#FAFAF7", rgb: "250, 250, 247" },
  { color: "#60A5FA", rgb: "96, 165, 250" },
  { color: "#3B82F6", rgb: "59, 130, 246" },
  { color: "#93C5FD", rgb: "147, 197, 253" },
  { color: "#94A3B8", rgb: "148, 163, 184" },
];

export class HeroParticleEngine {
  private width = 0;
  private height = 0;
  private dpr = 1;
  private particles: Particle[] = [];
  private targetPoints: Point2D[] = [];

  private offscreenCanvas: HTMLCanvasElement;
  private offscreenCtx: CanvasRenderingContext2D | null;

  private emitterX = 0;
  private emitterY = 0;
  private formationCenterX = 0;
  private formationCenterY = 0;
  private stageRect: { left: number; top: number; width: number; height: number } | null = null;

  private pointerX = 0;
  private pointerY = 0;
  private pointerActive = false;

  private isHolding = false;
  private cycleActive = false;
  private cycleElapsed = 0;
  private phase: EnginePhase = "idle";
  private wordIndex = 0;
  private simTime = 0;

  private maxActiveParticles = 420;
  private ambientCount = 72;
  private connectionRadius = 64;
  private lastConnectionCount = 0;
  private nextTargetCursor = 0;

  private spatialCells = new Map<number, number[]>();

  constructor() {
    this.offscreenCanvas = document.createElement("canvas");
    this.offscreenCtx = this.offscreenCanvas.getContext("2d", {
      willReadFrequently: true,
    });
  }

  public resize(width: number, height: number, dpr: number) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.dpr = Math.min(Math.max(1, dpr), 2);

    const area = this.width * this.height;
    const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 4 : 4;
    const isNarrow = this.width < 768;

    // Adaptive density balancing visual richness with smooth 60fps performance
    const densityFactor = cores <= 4 ? 0.85 : 1;
    this.maxActiveParticles = Math.round(
      Math.min(640, Math.max(240, (area / 1800) * densityFactor))
    );
    this.ambientCount = isNarrow ? 38 : Math.round(Math.min(82, Math.max(48, area / 18000)));
    this.connectionRadius = isNarrow ? 50 : 66;

    if (this.stageRect && this.stageRect.width > 40 && this.stageRect.height > 40) {
      this.formationCenterX = this.stageRect.left + this.stageRect.width * 0.5;
      this.formationCenterY = this.stageRect.top + this.stageRect.height * 0.42;
    } else if (this.width >= 1024) {
      this.emitterX = this.width * 0.72;
      this.emitterY = this.height * 0.76;
      this.formationCenterX = this.width * 0.73;
      this.formationCenterY = this.height * 0.44;
    } else {
      this.emitterX = this.width * 0.5;
      this.emitterY = this.height * 0.86;
      this.formationCenterX = this.width * 0.5;
      this.formationCenterY = this.height * 0.68;
    }

    if (!this.pointerActive) {
      this.pointerX = this.formationCenterX;
      this.pointerY = this.formationCenterY;
    }

    this.seedAmbientParticles();
    this.sampleWordTargets(this.getActiveWord());
  }

  public setStageBounds(left: number, top: number, width: number, height: number) {
    this.stageRect = { left, top, width, height };
    if (width > 40 && height > 40) {
      this.formationCenterX = left + width * 0.5;
      this.formationCenterY = top + height * 0.4;
      this.sampleWordTargets(this.getActiveWord());
    }
  }

  public setPointer(x: number, y: number, active: boolean) {
    this.pointerX = x;
    this.pointerY = y;
    this.pointerActive = active;
  }

  public setEmitterPosition(x: number, y: number) {
    if (x > 0 && y > 0) {
      this.emitterX = x;
      this.emitterY = y;
    }
  }

  public getEmitterAnchor(): Point2D {
    return { x: this.emitterX, y: this.emitterY };
  }

  public getActiveWord(): PhilosophyWord {
    return PHILOSOPHY_WORDS[this.wordIndex];
  }

  public selectWord(index: number, triggerFormation = true) {
    this.wordIndex = ((index % PHILOSOPHY_WORDS.length) + PHILOSOPHY_WORDS.length) % PHILOSOPHY_WORDS.length;
    this.sampleWordTargets(this.getActiveWord());
    if (triggerFormation) {
      this.startCycle(true);
    }
  }

  public startHold() {
    this.isHolding = true;
    if (!this.cycleActive || this.phase === "dissolving" || this.phase === "idle") {
      if (this.phase === "dissolving") {
        this.advanceWord();
      }
      this.startCycle(false);
    }
  }

  public endHold() {
    this.isHolding = false;
  }

  private advanceWord() {
    this.wordIndex = (this.wordIndex + 1) % PHILOSOPHY_WORDS.length;
    this.sampleWordTargets(this.getActiveWord());
  }

  private startCycle(instantBurst: boolean) {
    this.cycleActive = true;
    this.cycleElapsed = instantBurst ? 0.22 : 0;
    this.phase = "emitting";
    this.nextTargetCursor = 0;

    // Clear old non-ambient targets so fresh particles take the new word cleanly
    for (const p of this.particles) {
      if (!p.isAmbient) {
        p.hasTarget = false;
      }
    }

    // Immediate emission pulse across the core so word formation populates evenly
    const burstCount = Math.min(
      Math.floor(this.maxActiveParticles * (instantBurst ? 0.85 : 0.55)),
      Math.max(140, Math.floor(this.targetPoints.length * (instantBurst ? 0.92 : 0.55)))
    );
    for (let i = 0; i < burstCount; i++) {
      this.spawnEmittedParticle(instantBurst ? 0.95 : 1.05);
    }
    this.assignTargetsToEmitted();
  }

  private seedAmbientParticles() {
    const existingAmbient = this.particles.filter((p) => p.isAmbient);
    const nonAmbient = this.particles.filter((p) => !p.isAmbient);

    while (existingAmbient.length < this.ambientCount) {
      const swatch = PALETTE_SWATCHES[existingAmbient.length % PALETTE_SWATCHES.length];
      const x = Math.random() * this.width;
      const y = Math.random() * this.height;
      existingAmbient.push({
        x,
        y,
        prevX: x,
        prevY: y,
        vx: (Math.random() - 0.5) * 24,
        vy: (Math.random() - 0.5) * 18,
        ax: 0,
        ay: 0,
        targetX: x,
        targetY: y,
        hasTarget: false,
        age: Math.random() * 10,
        maxLife: 9999,
        color: swatch.color,
        rgb: swatch.rgb,
        opacity: 0.22 + Math.random() * 0.28,
        size: 1.1 + Math.random() * 1.1,
        variation: Math.random() * Math.PI * 2,
        dissolveDelay: 0,
        isAmbient: true,
      });
    }

    if (existingAmbient.length > this.ambientCount) {
      existingAmbient.length = this.ambientCount;
    }

    this.particles = [...existingAmbient, ...nonAmbient];
  }

  private sampleWordTargets(word: PhilosophyWord) {
    if (!this.offscreenCtx || this.width < 10 || this.height < 10) return;

    const stageWidth = this.stageRect?.width ?? this.width * 0.44;
    const maxWordWidth =
      this.width >= 1024
        ? Math.min(stageWidth * 0.92, 560)
        : Math.min(this.width * 0.86, 480);
    const baseFontSize =
      this.width >= 1024 ? 116 : this.width >= 640 ? 90 : 58;
    const canvasW = Math.ceil(maxWordWidth + 48);
    const canvasH = Math.ceil(baseFontSize * 1.55);

    this.offscreenCanvas.width = canvasW;
    this.offscreenCanvas.height = canvasH;

    const ctx = this.offscreenCtx;
    ctx.clearRect(0, 0, canvasW, canvasH);

    let fontSize = baseFontSize;
    ctx.font = `700 ${fontSize}px "Space Grotesk", "Plus Jakarta Sans", system-ui, sans-serif`;
    const measured = ctx.measureText(word).width;
    if (measured > maxWordWidth) {
      fontSize = Math.floor(fontSize * (maxWordWidth / measured));
      ctx.font = `700 ${fontSize}px "Space Grotesk", "Plus Jakarta Sans", system-ui, sans-serif`;
    }

    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(word, canvasW / 2, canvasH / 2);

    const imgData = ctx.getImageData(0, 0, canvasW, canvasH).data;
    const rawPoints: Point2D[] = [];
    const scanStep = this.width < 640 ? 4 : 3;

    for (let py = 0; py < canvasH; py += scanStep) {
      for (let px = 0; px < canvasW; px += scanStep) {
        const alpha = imgData[(py * canvasW + px) * 4 + 3];
        if (alpha > 135) {
          rawPoints.push({
            x: this.formationCenterX + (px - canvasW / 2),
            y: this.formationCenterY + (py - canvasH / 2),
          });
        }
      }
    }

    if (rawPoints.length === 0) {
      this.targetPoints = [];
      return;
    }

    // Evenly subsample rawPoints down to target budget (~320 desktop / ~180 mobile)
    const targetCap = Math.min(rawPoints.length, Math.floor(this.maxActiveParticles * 0.84));
    const stride = rawPoints.length / targetCap;
    const sampled: Point2D[] = [];
    for (let i = 0; i < targetCap; i++) {
      const idx = Math.min(rawPoints.length - 1, Math.floor(i * stride));
      sampled.push(rawPoints[idx]);
    }

    // Distribute points across all letters evenly using deterministic shuffle + order index
    for (let i = sampled.length - 1; i > 0; i--) {
      const j = (i * 2654435761) % (i + 1);
      const tmp = sampled[i];
      sampled[i] = sampled[j];
      sampled[j] = tmp;
    }
    this.targetPoints = sampled;
    this.nextTargetCursor = 0;
  }

  private spawnEmittedParticle(energyScale = 1) {
    const activeNonAmbient = this.particles.reduce((acc, p) => acc + (p.isAmbient ? 0 : 1), 0);
    if (activeNonAmbient >= this.maxActiveParticles) return;

    const swatch = PALETTE_SWATCHES[Math.floor(Math.random() * PALETTE_SWATCHES.length)];
    const dx = this.formationCenterX - this.emitterX;
    const dy = this.formationCenterY - this.emitterY;
    const baseAngle = Math.atan2(dy, dx);
    const spread = (Math.random() - 0.5) * 1.45;
    const angle = baseAngle + spread;
    const speed = (140 + Math.random() * 210) * energyScale;

    const jitterX = (Math.random() - 0.5) * 18;
    const jitterY = (Math.random() - 0.5) * 18;
    const x = this.emitterX + jitterX;
    const y = this.emitterY + jitterY;

    this.particles.push({
      x,
      y,
      prevX: x,
      prevY: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      ax: 0,
      ay: 0,
      targetX: this.formationCenterX,
      targetY: this.formationCenterY,
      hasTarget: false,
      age: 0,
      maxLife: 4.5 + Math.random() * 2.2,
      color: swatch.color,
      rgb: swatch.rgb,
      opacity: 0.72 + Math.random() * 0.28,
      size: 1.35 + Math.random() * 1.45,
      variation: Math.random() * Math.PI * 2,
      dissolveDelay: Math.random() * 0.55,
      isAmbient: false,
    });
  }

  private assignTargetsToEmitted() {
    if (this.targetPoints.length === 0) return;

    for (const p of this.particles) {
      if (p.isAmbient || p.hasTarget) continue;
      if (this.nextTargetCursor >= this.targetPoints.length) break;

      const pt = this.targetPoints[this.nextTargetCursor];
      this.nextTargetCursor++;

      p.targetX = pt.x;
      p.targetY = pt.y;
      p.hasTarget = true;
      // Staggered dissolution left-to-right across the letterform
      const normX = Math.max(
        0,
        Math.min(1, (pt.x - (this.formationCenterX - 240)) / 480)
      );
      p.dissolveDelay = normX * 0.45 + Math.random() * 0.22;
    }
  }

  public step(dtRaw: number) {
    const dt = Math.min(Math.max(dtRaw, 0.001), 0.045);
    this.simTime += dt;

    // Lifecycle progression
    if (this.cycleActive) {
      this.cycleElapsed += dt;

      if (this.isHolding) {
        // Holding fuels fresh particles and extends word stability once formed
        const emitPerSec = this.width < 640 ? 230 : 340;
        const count = Math.max(1, Math.round(emitPerSec * dt));
        for (let i = 0; i < count; i++) {
          this.spawnEmittedParticle(1);
        }
        this.assignTargetsToEmitted();

        if (this.cycleElapsed < 0.3) {
          this.phase = "emitting";
        } else if (this.cycleElapsed < 0.72) {
          this.phase = "exploring";
        } else {
          this.phase = "forming";
          if (this.cycleElapsed > 2.3) {
            this.cycleElapsed = 2.3;
          }
        }
      } else {
        // Released: let brief taps gracefully complete Emit -> Explore -> Form -> Dissolve
        if (this.cycleElapsed < 0.3) {
          this.phase = "emitting";
          const burst = Math.max(1, Math.round(180 * dt));
          for (let i = 0; i < burst; i++) this.spawnEmittedParticle(1);
          this.assignTargetsToEmitted();
        } else if (this.cycleElapsed < 0.72) {
          this.phase = "exploring";
          const topUp = Math.max(1, Math.round(140 * dt));
          for (let i = 0; i < topUp; i++) this.spawnEmittedParticle(0.95);
          this.assignTargetsToEmitted();
        } else if (this.cycleElapsed < 2.95) {
          this.phase = "forming";
          this.assignTargetsToEmitted();
        } else if (this.cycleElapsed < 4.55) {
          this.phase = "dissolving";
        } else {
          this.cycleActive = false;
          this.phase = "idle";
          this.advanceWord();
        }
      }
    }

    const dissolveElapsed = Math.max(0, this.cycleElapsed - 2.95);

    // Update particle kinematics
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.prevX = p.x;
      p.prevY = p.y;
      p.age += dt;
      p.ax = 0;
      p.ay = 0;

      // Multi-octave trigonometric flow field
      const nx = p.x * 0.0055;
      const ny = p.y * 0.0055;
      const flowAngle =
        Math.sin(nx * 2.1 + this.simTime * 0.85 + p.variation * 0.12) * Math.PI +
        Math.cos(ny * 2.3 - this.simTime * 0.65) * 1.4;

      if (p.isAmbient) {
        p.ax += Math.cos(flowAngle) * 26 + 8;
        p.ay += Math.sin(flowAngle) * 22;

        if (this.pointerActive) {
          const pdx = p.x - this.pointerX;
          const pdy = p.y - this.pointerY;
          const distSq = pdx * pdx + pdy * pdy;
          if (distSq > 4 && distSq < 22500) {
            const dist = Math.sqrt(distSq);
            const force = ((150 - dist) / 150) * 160;
            p.ax += (pdx / dist) * force;
            p.ay += (pdy / dist) * force;
          }
        }

        p.vx = (p.vx + p.ax * dt) * 0.96;
        p.vy = (p.vy + p.ay * dt) * 0.96;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.x < -20) p.x = this.width + 20;
        if (p.x > this.width + 20) p.x = -20;
        if (p.y < -20) p.y = this.height + 20;
        if (p.y > this.height + 20) p.y = -20;
        continue;
      }

      // Emitted / System-building particles
      if (this.phase === "emitting" || this.phase === "exploring") {
        const swirlStrength = this.phase === "emitting" ? 130 : 210;
        p.ax += Math.cos(flowAngle) * swirlStrength;
        p.ay += Math.sin(flowAngle) * swirlStrength;

        // Gentle gravitational pull toward the assembly zone during exploration
        if (this.phase === "exploring" && p.hasTarget) {
          const toTargetX = p.targetX - p.x;
          const toTargetY = p.targetY - p.y;
          p.ax += toTargetX * 2.4;
          p.ay += toTargetY * 2.4;
        }
      } else if (this.phase === "forming" && p.hasTarget) {
        // Spring-damped steering toward exact sampled typography coordinate
        const microX = Math.sin(this.simTime * 2.6 + p.variation) * 0.55;
        const microY = Math.cos(this.simTime * 2.2 + p.variation) * 0.55;
        const dx = p.targetX + microX - p.x;
        const dy = p.targetY + microY - p.y;
        p.ax += dx * 42 - p.vx * 7.2;
        p.ay += dy * 42 - p.vy * 7.2;
      } else if (this.phase === "dissolving" || !this.cycleActive) {
        if (dissolveElapsed >= p.dissolveDelay || !this.cycleActive) {
          // Stage E — Dissolution drift away along vector wind
          p.ax += Math.cos(flowAngle) * 95 + 52;
          p.ay += Math.sin(flowAngle) * 85 - 28;
          p.opacity -= dt * 0.72;
        } else if (p.hasTarget) {
          const dx = p.targetX - p.x;
          const dy = p.targetY - p.y;
          p.ax += dx * 18 - p.vx * 4.5;
          p.ay += dy * 18 - p.vy * 4.5;
        }
      }

      // Subtle interactive cursor deflection even during formation
      if (this.pointerActive) {
        const pdx = p.x - this.pointerX;
        const pdy = p.y - this.pointerY;
        const distSq = pdx * pdx + pdy * pdy;
        if (distSq > 9 && distSq < 11000) {
          const dist = Math.sqrt(distSq);
          const push = ((105 - dist) / 105) * 420;
          p.ax += (pdx / dist) * push;
          p.ay += (pdy / dist) * push;
        }
      }

      const damping = this.phase === "forming" ? 0.88 : 0.945;
      p.vx = (p.vx + p.ax * dt) * damping;
      p.vy = (p.vy + p.ay * dt) * damping;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.opacity <= 0.02 || p.age > p.maxLife) {
        this.particles.splice(i, 1);
      }
    }
  }

  public render(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    // Clear canvas cleanly
    ctx.clearRect(0, 0, this.width, this.height);

    // Subtle atmospheric radial focus behind assembly field
    const glowGrad = ctx.createRadialGradient(
      this.formationCenterX,
      this.formationCenterY,
      20,
      this.formationCenterX,
      this.formationCenterY,
      Math.max(this.width * 0.42, 260)
    );
    glowGrad.addColorStop(0, this.phase === "forming" ? "rgba(59, 130, 246, 0.14)" : "rgba(59, 130, 246, 0.06)");
    glowGrad.addColorStop(1, "rgba(10, 12, 16, 0)");
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, this.width, this.height);

    // Subtle subtle guide silhouette while forming so word reads cleanly at every step
    if ((this.phase === "forming" || this.phase === "exploring") && this.targetPoints.length > 0) {
      const hintAlpha = this.phase === "forming" ? 0.05 : 0.02;
      ctx.save();
      ctx.globalAlpha = hintAlpha;
      ctx.fillStyle = "#60A5FA";
      const baseSize = this.width >= 1024 ? 120 : this.width >= 640 ? 94 : 62;
      ctx.font = `700 ${baseSize}px "Space Grotesk", "Plus Jakarta Sans", system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(this.getActiveWord(), this.formationCenterX, this.formationCenterY);
      ctx.restore();
    }

    // Build spatial hash for Stage C — Connection (O(N) neighborhood edges)
    this.spatialCells.clear();
    const cellSize = this.connectionRadius;
    const strideX = Math.ceil(this.width / cellSize) + 2;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const cx = Math.floor(p.x / cellSize);
      const cy = Math.floor(p.y / cellSize);
      const key = cy * strideX + cx;
      let bucket = this.spatialCells.get(key);
      if (!bucket) {
        bucket = [];
        this.spatialCells.set(key, bucket);
      }
      bucket.push(i);
    }

    let drawnConnections = 0;
    const maxConnections = this.width < 640 ? 220 : 520;
    const connectRadius = this.phase === "forming" ? this.connectionRadius * 0.56 : this.connectionRadius;
    const connectRadiusSq = connectRadius * connectRadius;

    ctx.lineWidth = 0.75;
    for (let i = 0; i < this.particles.length && drawnConnections < maxConnections; i++) {
      const a = this.particles[i];
      const cx = Math.floor(a.x / cellSize);
      const cy = Math.floor(a.y / cellSize);

      let localLinks = 0;
      for (let oy = -1; oy <= 1 && localLinks < 3; oy++) {
        for (let ox = -1; ox <= 1 && localLinks < 3; ox++) {
          const bucket = this.spatialCells.get((cy + oy) * strideX + (cx + ox));
          if (!bucket) continue;

          for (let k = 0; k < bucket.length && localLinks < 3; k++) {
            const j = bucket[k];
            if (j <= i) continue;
            const b = this.particles[j];

            // Connect either ambient-ambient or active-active for visual coherence
            if (a.isAmbient !== b.isAmbient && this.phase === "idle") continue;

            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < connectRadiusSq) {
              const dist = Math.sqrt(distSq);
              const strength = 1 - dist / connectRadius;
              const baseOpacity = a.isAmbient && b.isAmbient ? 0.16 : 0.34;
              const alpha = Math.min(a.opacity, b.opacity) * strength * baseOpacity;
              if (alpha > 0.025) {
                ctx.strokeStyle =
                  a.rgb === "59, 130, 246" || b.rgb === "59, 130, 246"
                    ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
                    : `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
                drawnConnections++;
                localLinks++;
              }
            }
          }
        }
      }
    }
    this.lastConnectionCount = drawnConnections;

    // Draw subtle flow trails & crisp engineering nodes
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const speedSq = (p.x - p.prevX) ** 2 + (p.y - p.prevY) ** 2;

      if (!p.isAmbient && speedSq > 1.8) {
        ctx.strokeStyle = `rgba(${p.rgb}, ${(p.opacity * 0.38).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.8, p.size * 0.65);
        ctx.beginPath();
        ctx.moveTo(p.prevX - (p.x - p.prevX) * 1.4, p.prevY - (p.y - p.prevY) * 1.4);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }

      ctx.fillStyle = `rgba(${p.rgb}, ${p.opacity.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle pointer reticle when mouse is inside hero
    if (this.pointerActive && this.width >= 768) {
      ctx.strokeStyle = "rgba(96, 165, 250, 0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(this.pointerX, this.pointerY, 16, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  public getSnapshot(): HeroEngineSnapshot {
    const activeParticleCount = this.particles.length;
    const chargeProgress = this.cycleActive
      ? Math.min(1, this.cycleElapsed / 1.4)
      : 0;
    return {
      phase: this.phase,
      activeWord: this.getActiveWord(),
      wordIndex: this.wordIndex,
      activeParticleCount,
      connectionCount: this.lastConnectionCount,
      chargeProgress,
    };
  }
}
