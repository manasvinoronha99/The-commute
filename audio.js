// Museum Audio System - Creates procedural ambient sounds using Web Audio API

class MuseumAudioSystem {
    constructor() {
        this.audioContext = null;
        this.isEnabled = true;
        this.masterGain = null;
        this.activeOscillators = [];
        this.activeSources = [];

        // Current atmosphere parameters
        this.atmosphereType = 'neutral';
        this.timeOfDay = 'morning';
    }

    initialize() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.masterGain = this.audioContext.createGain();
            this.masterGain.connect(this.audioContext.destination);
            this.masterGain.gain.value = 0.3; // Master volume

            console.log('Audio system initialized');
        } catch (error) {
            console.warn('Web Audio API not supported:', error);
            this.isEnabled = false;
        }
    }

    // Create ambient base layer (subtle room tone)
    createAmbientBase(frequency = 80, volume = 0.02) {
        if (!this.isEnabled || !this.audioContext) return null;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();

        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;

        filter.type = 'lowpass';
        filter.frequency.value = 200;

        gainNode.gain.value = volume;

        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.masterGain);

        oscillator.start();

        this.activeOscillators.push({ oscillator, gainNode, filter });
        return { oscillator, gainNode, filter };
    }

    // Create echo/reverb effect
    createEcho(delayTime = 0.5, feedback = 0.3) {
        if (!this.isEnabled || !this.audioContext) return null;

        const delay = this.audioContext.createDelay();
        const feedbackGain = this.audioContext.createGain();
        const wetGain = this.audioContext.createGain();

        delay.delayTime.value = delayTime;
        feedbackGain.gain.value = feedback;
        wetGain.gain.value = 0.3;

        delay.connect(feedbackGain);
        feedbackGain.connect(delay);
        delay.connect(wetGain);
        wetGain.connect(this.masterGain);

        return { delay, feedbackGain, wetGain };
    }

    // Play a single "footstep" sound
    playFootstep(volume = 0.1) {
        if (!this.isEnabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();

        oscillator.type = 'square';
        oscillator.frequency.value = 80 + Math.random() * 40;

        filter.type = 'lowpass';
        filter.frequency.value = 200;

        gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.1);

        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.masterGain);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }

    // Play whisper effect (high frequency oscillation)
    playWhisper(duration = 2, volume = 0.03) {
        if (!this.isEnabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();

        oscillator.type = 'sawtooth';
        oscillator.frequency.value = 1000 + Math.random() * 2000;

        filter.type = 'bandpass';
        filter.frequency.value = 2000 + Math.random() * 1000;
        filter.Q.value = 10;

        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.5);
        gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + duration);

        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.masterGain);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    // Play mystical chime
    playChime(frequency = 440, volume = 0.15) {
        if (!this.isEnabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;

        gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 2);

        oscillator.connect(gainNode);
        gainNode.connect(this.masterGain);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 2);
    }

    // Play harmonious chord
    playHarmoniousChord() {
        if (!this.isEnabled || !this.audioContext) return;

        const frequencies = [261.63, 329.63, 392.00]; // C major chord
        frequencies.forEach((freq, index) => {
            setTimeout(() => {
                this.playChime(freq, 0.08);
            }, index * 200);
        });
    }

    // Play dissonant sound
    playDissonantSound() {
        if (!this.isEnabled || !this.audioContext) return;

        const frequencies = [277, 311, 370]; // Dissonant intervals
        frequencies.forEach((freq, index) => {
            setTimeout(() => {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();

                oscillator.type = 'sawtooth';
                oscillator.frequency.value = freq;

                gainNode.gain.setValueAtTime(0.06, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 1.5);

                oscillator.connect(gainNode);
                gainNode.connect(this.masterGain);

                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 1.5);
            }, index * 100);
        });
    }

    // Update atmosphere based on compatibility
    updateAtmosphere(compatibilityType) {
        this.atmosphereType = compatibilityType;

        // Clear existing atmosphere layers
        this.stopAllOscillators();

        // Create new atmosphere
        switch(compatibilityType) {
            case 'harmonious':
                this.createHarmoniousAtmosphere();
                break;
            case 'curious':
                this.createCuriousAtmosphere();
                break;
            case 'dissonant':
                this.createDissonantAtmosphere();
                break;
            case 'chaotic':
                this.createChaoticAtmosphere();
                break;
            default:
                this.createNeutralAtmosphere();
        }
    }

    createHarmoniousAtmosphere() {
        // Warm, pleasant base tone
        this.createAmbientBase(110, 0.015);
        this.createAmbientBase(165, 0.01); // Perfect fifth

        // Occasional pleasant chimes
        this.scheduleRandomEvent(() => this.playHarmoniousChord(), 8000, 15000);
    }

    createCuriousAtmosphere() {
        // Neutral base with interesting variations
        this.createAmbientBase(100, 0.02);

        // Occasional whispers
        this.scheduleRandomEvent(() => this.playWhisper(1.5, 0.02), 5000, 12000);

        // Random footsteps
        this.scheduleRandomEvent(() => this.playFootstep(0.08), 3000, 8000);
    }

    createDissonantAtmosphere() {
        // Slightly uncomfortable base frequency
        this.createAmbientBase(85, 0.025);
        this.createAmbientBase(123, 0.015); // Dissonant interval

        // Occasional unsettling sounds
        this.scheduleRandomEvent(() => this.playDissonantSound(), 6000, 12000);
    }

    createChaoticAtmosphere() {
        // Multiple conflicting frequencies
        this.createAmbientBase(77, 0.03);
        this.createAmbientBase(113, 0.025);
        this.createAmbientBase(149, 0.02);

        // Frequent disturbing sounds
        this.scheduleRandomEvent(() => this.playWhisper(0.8, 0.05), 2000, 5000);
        this.scheduleRandomEvent(() => this.playDissonantSound(), 3000, 6000);
        this.scheduleRandomEvent(() => this.playFootstep(0.15), 1000, 3000);
    }

    createNeutralAtmosphere() {
        // Simple, quiet base
        this.createAmbientBase(90, 0.018);

        // Very occasional sounds
        this.scheduleRandomEvent(() => this.playFootstep(0.06), 8000, 20000);
    }

    // Schedule random events
    scheduleRandomEvent(callback, minInterval, maxInterval) {
        if (!this.isEnabled) return;

        const schedule = () => {
            if (this.isEnabled) {
                callback();
                const nextInterval = minInterval + Math.random() * (maxInterval - minInterval);
                setTimeout(schedule, nextInterval);
            }
        };

        const initialDelay = Math.random() * maxInterval;
        setTimeout(schedule, initialDelay);
    }

    // Play artifact placement sound
    playPlacementSound(artifactType) {
        if (!this.isEnabled || !this.audioContext) return;

        // Different sounds for different artifact categories
        const soundMap = {
            ancient: { freq: 220, type: 'sine' },
            industrial: { freq: 330, type: 'square' },
            personal: { freq: 440, type: 'triangle' },
            mystical: { freq: 550, type: 'sine' }
        };

        const sound = soundMap[artifactType] || soundMap.personal;
        this.playChime(sound.freq, 0.12);
    }

    // Play removal sound
    playRemovalSound() {
        if (!this.isEnabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(440, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(220, this.audioContext.currentTime + 0.3);

        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.3);

        oscillator.connect(gainNode);
        gainNode.connect(this.masterGain);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.3);
    }

    // Time of day changes
    transitionToNight() {
        if (!this.isEnabled) return;

        this.timeOfDay = 'night';

        // Reduce master volume slightly
        if (this.masterGain) {
            this.masterGain.gain.linearRampToValueAtTime(0.2, this.audioContext.currentTime + 2);
        }

        // Play transition sound
        this.playWhisper(3, 0.04);
    }

    transitionToMorning() {
        if (!this.isEnabled) return;

        this.timeOfDay = 'morning';

        // Restore master volume
        if (this.masterGain) {
            this.masterGain.gain.linearRampToValueAtTime(0.3, this.audioContext.currentTime + 2);
        }

        // Play transition sound
        this.playChime(523.25, 0.1); // High C
    }

    // Stop all oscillators
    stopAllOscillators() {
        this.activeOscillators.forEach(({ oscillator }) => {
            try {
                oscillator.stop();
            } catch (e) {
                // Already stopped
            }
        });
        this.activeOscillators = [];
    }

    // Toggle audio on/off
    toggle() {
        this.isEnabled = !this.isEnabled;

        if (!this.isEnabled) {
            this.stopAllOscillators();
            if (this.masterGain) {
                this.masterGain.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 0.5);
            }
        } else {
            if (!this.audioContext) {
                this.initialize();
            }
            if (this.masterGain) {
                this.masterGain.gain.linearRampToValueAtTime(0.3, this.audioContext.currentTime + 0.5);
            }
            this.updateAtmosphere(this.atmosphereType);
        }

        return this.isEnabled;
    }

    // Set master volume
    setVolume(volume) {
        if (this.masterGain && this.isEnabled) {
            this.masterGain.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.2);
        }
    }
}

// Create global audio system instance
const museumAudio = new MuseumAudioSystem();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MuseumAudioSystem;
}
