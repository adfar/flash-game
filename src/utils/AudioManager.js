export class AudioManager {
    constructor() {
        this.context = new (window.AudioContext || window.webkitAudioContext)();
        this.sounds = {};
    }

    // Since I can't provide actual MP3 files easily without being able to upload them,
    // I will use some basic oscillator sounds for "SFX" and a placeholder method for music.
    // For "Christmas music", I recommend the user adds their own .mp3 files to public/assets/audio/

    playJump() {
        this.beep(440, 0.1);
    }

    playHurt() {
        this.beep(220, 0.3);
    }

    playWin() {
        this.beep(880, 0.5);
    }

    beep(freq, duration) {
        if (!this.context) return;
        const osc = this.context.createOscillator();
        const gain = this.context.createGain();
        osc.connect(gain);
        gain.connect(this.context.destination);
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.1, this.context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + duration);
        osc.start();
        osc.stop(this.context.currentTime + duration);
    }
}
