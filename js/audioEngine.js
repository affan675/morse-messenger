const AudioEngine = {
    ctx: null,
    
    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
        }
    },

    play(duration) {
        this.init();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'square';
        osc.frequency.setValueAtTime(600, this.ctx.currentTime); // 600Hz tone
        
        // Anti-click envelope
        gain.gain.setValueAtTime(0, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1, this.ctx.currentTime + 0.01);
        gain.gain.setValueAtTime(1, this.ctx.currentTime + (duration / 1000) - 0.01);
        gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + (duration / 1000));

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start();
        osc.stop(this.ctx.currentTime + (duration / 1000));
    }
};