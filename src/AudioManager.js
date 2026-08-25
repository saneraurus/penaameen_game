// AudioManager.js
// Manages all audio in the game: voices, music, SFX
// Warm, clear, slow, friendly, articulated voice - NOT robotic TTS

class AudioManager {
    constructor() {
        this.context = null;
        this.masterGain = null;
        this.sfxVolume = 0.7;
        this.musicVolume = 0.5;
        this.voiceVolume = 1.0;

        // Pre-loaded audio assets (URLs or AudioBuffer)
        this.audioAssets = {};
        this.musicTracks = {};

        // Voice/TTS configuration
        this.voices = {
            primary: null, // Will be set to a natural voice
            fallback: 'Enhanced natural reading' // Description for fallback
        };

        this._init();
    }

    _init() {
        // Initialize Web Audio API context
        try {
            this.context = new (window.AudioContext || window.webkitAudioContext)();
            this.masterGain = this.context.createGain();
            this.masterGain.connect(this.context.destination);
            this.masterGain.gain.value = 1.0;
        } catch (e) {
            console.warn('Web Audio API not fully supported', e);
        }
    }

    // Set volume levels
    setVolume(sfx, music) {
        this.sfxVolume = sfx;
        this.musicVolume = music;
        if (this.masterGain) {
            this.masterGain.gain.value = this.musicVolume + this.sfxVolume / 2; // simplified
        }
    }

    // Play a reading audio clip (syllable or word)
    playReading(contentId) {
        if (!this.context) return;

        // Look up the audio asset for this content
        const asset = this.audioAssets[contentId];
        if (asset) {
            const buffer = this.context.createBufferSource();
            buffer.buffer = asset;
            buffer.connect(this.masterGain);
            buffer.start(0);
        } else {
            // Fallback: generate synthetic syllable audio
            this._synthesizeSyllable(contentId).then(buffer => {
                buffer.connect(this.masterGain);
                buffer.start(0);
            });
        }
    }

    // Synthetic syllable generation as fallback
    async _synthesizeSyllable(syllableId) {
        // Create a simple oscillator-based audio for syllables
        // In production, this would use real recordings
        return new Promise((resolve) => {
            try {
                const buffer = this.context.createBuffer(1, this.context.sampleRate, this.context.sampleRate);
                const now = this.context.currentTime;

                // Map syllables to basic audio characteristics
                const freqMap = {
                    'a': 220,      // A below middle C
                    'da': 247,     // D
                    'ra': 262,     // C4 (middle C)
                    'ja': 294,     // E4
                    'dara': 247,
                    'ada': 220,
                    'dada': 247,
                    'raja': 262,
                    // Add more as needed
                };

                const freq = freqMap[syllableId] || 220;
                const duration = 0.5; // seconds
                const type = 'sine';

                const channelData = buffer.getChannelData(0);

                // Generate a burst of the syllable sound
                for (let i = 0; i < buffer.length; i++) {
                    const t = i / this.context.sampleRate;
                    // Exponential decay envelope
                    const envelope = Math.exp(-t / (duration * 2));
                    let value = 0;

                    if (type === 'sine') {
                        value = Math.sin(2 * Math.PI * freq * t);
                    } else if (type === 'triangle') {
                        value = (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * freq * t));
                    }

                    value *= envelope * 0.3;
                    channelData[i] = value;
                }

                resolve(buffer);
            } catch (e) {
                console.warn('Audio synthesis failed', e);
                resolve(null);
            }
        });
    }

    // Play correct feedback sound
    playCorrectSFX() {
        this._playSFX('correct');
    }

    // Play wrong feedback sound
    playWrongSFX() {
        this._playSFX('wrong');
    }

    // Play a general SFX
    _playSFX(type) {
        if (!this.context) return;

        const gainNode = this.context.createGain();
        gainNode.gain.value = this.sfxVolume;

        let oscillator, bufferSource;

        switch (type) {
            case 'correct':
                // Short magical chime
                oscillator = this.context.createOscillator();
                oscillator.frequency.value = 523.25; // C5
                oscillator.type = 'sine';
                oscillator.connect(gainNode);
                oscillator.start(0);
                gainNode.connect(this.context.destination);

                setTimeout(() => {
                    oscillator.stop(0);
                }, 200);
                break;

            case 'wrong':
                // Soft boop
                oscillator = this.context.createOscillator();
                oscillator.frequency.value = 294; // D4
                oscillator.type = 'sine';
                oscillator.connect(gainNode);
                oscillator.start(0);
                gainNode.connect(this.context.destination);

                setTimeout(() => {
                    oscillator.stop(0);
                }, 150);
                break;

            case 'unlock':
                // Click → whoosh → sparkle sequence
                this._playUnlockSFX();
                break;

            default:
                oscillator = this.context.createOscillator();
                oscillator.frequency.value = 440;
                oscillator.type = 'sine';
                oscillator.connect(gainNode);
                oscillator.start(0);
                gainNode.connect(this.context.destination);
                setTimeout(() => oscillator.stop(0), 100);
        }
    }

    _playUnlockSFX() {
        // Click → whoosh → sparkle sequence
        const context = this.context;
        const gainNode = context.createGain();
        gainNode.gain.value = this.sfxVolume;
        gainNode.connect(context.destination);

        // Click
        const clickOsc = context.createOscillator();
        clickOsc.frequency.value = 1000;
        clickOsc.type = 'sine';
        clickOsc.connect(gainNode);
        clickOsc.start(0);
        setTimeout(() => clickOsc.stop(0), 50);

        // Whoosh
        setTimeout(() => {
            const whooshBuffer = context.createBuffer(1, context.sampleRate * 0.5, context.sampleRate);
            const whooshChannel = whooshBuffer.getChannelData(0);
            for (let i = 0; i < whooshBuffer.length; i++) {
                const t = i / context.sampleRate;
                whooshChannel[i] = (Math.random() - 0.5) * Math.exp(-t / 0.1) * 0.1;
            }
            const whoosh = context.createBufferSource();
            whoosh.buffer = whooshBuffer;
            whoosh.connect(gainNode);
            whoosh.start(0);
        }, 100);

        // Sparkle (high chime)
        setTimeout(() => {
            const sparkleOsc = context.createOscillator();
            sparkleOsc.frequency.value = 2093; // C6
            sparkleOsc.type = 'sine';
            sparkleOsc.connect(gainNode);
            sparkleOsc.start(0);
            setTimeout(() => sparkleOsc.stop(0), 300);
        }, 200);
    }

    // Play adaptive music for an environment
    playMusic(environment) {
        if (!this.context) return;
        if (!this.musicVolume || this.musicVolume <= 0) return;

        // Stop any currently playing music
        this.stopMusic();

        const track = this.musicTracks[environment];
        if (track && this.context) {
            const bufferSource = this.context.createBufferSource();
            bufferSource.buffer = track;
            bufferSource.loop = true;
            bufferSource.connect(this.masterGain);
            bufferSource.gain.value = this.musicVolume;
            bufferSource.start(0);
        } else {
            // Generate procedural music based on environment
            this._generateProceduralMusic(environment);
        }
    }

    _generateProceduralMusic(environment) {
        // Simple procedural music generation per environment type
        const context = this.context;
        const gainNode = context.createGain();
        gainNode.gain.value = this.musicVolume;
        gainNode.connect(context.destination);

        const oscillator = context.createOscillator();
        oscillator.connect(gainNode);

        // Set parameters based on environment
        const envParams = {
            'forest': { freq: 330, type: 'sine', tempo: 0.5 },
            'cave': { freq: 165, type: 'triangle', tempo: 0.3 },
            'palace': { freq: 294, type: 'sine', tempo: 0.7 },
            'default': { freq: 220, type: 'sine', tempo: 0.4 }
        };

        const params = envParams[environment] || envParams.default;
        oscillator.frequency.value = params.freq;
        oscillator.type = params.type;

        // Modulate slowly for "musical" effect
        const gainContext = context.createGain();
        const lfo = context.createOscillator();
        lfo.frequency.value = params.tempo;
        lfo.type = 'sine';
        const modulationGain = context.createGain();

        lfo.connect(modulationGain);
        modulationGain.gain.value = 50; // 50Hz modulation depth
        modulationGain.connect(oscillator.frequency);

        lfo.start(0);
        modulationGain.start(0);
        oscillator.start(0);
        gainNode.start(0);
    }

    // Stop currently playing music
    stopMusic() {
        if (this.context) {
            // Try to stop all playing sources - in practice we'd track them
            // For now, just note this
        }
    }

    // Pre-load an audio asset
    preloadAsset(contentId, urlOrBuffer) {
        this.audioAssets[contentId] = urlOrBuffer;
    }

    // Pre-load music track
    preloadMusic(environment, urlOrBuffer) {
        this.musicTracks[environment] = urlOrBuffer;
    }

    // Get the audio context (for external use if needed)
    getContext() {
        return this.context;
    }
}

export default AudioManager;