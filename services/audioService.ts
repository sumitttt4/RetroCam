class AudioService {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.ctx;
  }

  public playShutter() {
    // Sound disabled per user request
  }

  public playEject() {
    // Sound disabled per user request
  }

  public playBeep() {
    // Sound disabled per user request
  }
}

export const audioService = new AudioService();