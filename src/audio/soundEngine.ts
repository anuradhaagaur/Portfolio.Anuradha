/**
 * Synthesizes subtle architectural void resonance using Web Audio API.
 * Disabled by default; starts only on explicit user interaction.
 */
class ArchitecturalSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private oscs: OscillatorNode[] = [];

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public start(): void {
    if (this.isPlaying || typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(0.045, this.ctx.currentTime + 1.5);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(260, this.ctx.currentTime);

    filter.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    // Subtle fifth harmonic drone (A1 + E2 + B2)
    const freqs = [55, 82.41, 123.47];
    this.oscs = freqs.map((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx!.currentTime);
      const gain = this.ctx!.createGain();
      gain.gain.setValueAtTime(idx === 0 ? 0.6 : 0.2, this.ctx!.currentTime);
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      return osc;
    });

    this.isPlaying = true;
  }

  public stop(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    const activeOscs = [...this.oscs];
    const activeCtx = this.ctx;
    setTimeout(() => {
      activeOscs.forEach((o) => {
        try {
          o.stop();
        } catch {
          // ignore
        }
      });
      activeCtx.close().catch(() => undefined);
    }, 450);
    this.oscs = [];
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
  }
}

export const soundEngine = new ArchitecturalSoundEngine();
