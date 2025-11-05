// Museum State Manager - Main orchestration and state management

class MuseumState {
    constructor() {
        this.currentRoom = 'main';
        this.timeOfDay = 'morning';
        this.day = 1;
        this.visitorCount = 0;

        // Track artifacts in each room and slot
        this.rooms = {
            main: { slots: [null, null, null], locked: false },
            east: { slots: [null, null, null], locked: false },
            west: { slots: [null, null, null], locked: false },
            vault: { slots: [null, null, null], locked: false }
        };

        this.currentCompatibility = null;
        this.harmonyLevel = 50; // 0-100 scale

        // Track museum history
        this.history = [];
    }

    initialize() {
        this.renderArtifactCollection();
        this.setupEventListeners();
        this.updateMuseumState();

        // Initialize systems
        window.museumAudio.initialize();
        window.museumInteractions.initialize();

        // Start shadow animation
        window.museumInteractions.animateShadows();

        // Create initial neutral atmosphere
        window.museumAudio.updateAtmosphere('neutral');

        console.log('Museum initialized');
    }

    renderArtifactCollection() {
        const container = document.getElementById('artifactCollection');
        container.innerHTML = '';

        Object.values(ARTIFACTS).forEach(artifact => {
            const item = document.createElement('div');
            item.className = 'artifact-item';
            item.draggable = true;
            item.dataset.artifactId = artifact.id;
            item.dataset.category = artifact.category;

            item.innerHTML = `
                <div class="artifact-icon">${artifact.icon}</div>
                <div class="artifact-name">${artifact.name}</div>
                <div class="artifact-category">${artifact.category}</div>
            `;

            container.appendChild(item);
        });

        // Setup filtering
        this.setupArtifactFiltering();
    }

    setupArtifactFiltering() {
        const filterBtns = document.querySelectorAll('.filter-btn');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;

                // Update active state
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter artifacts
                const artifacts = document.querySelectorAll('.artifact-item');
                artifacts.forEach(artifact => {
                    if (category === 'all' || artifact.dataset.category === category) {
                        artifact.style.display = '';
                    } else {
                        artifact.style.display = 'none';
                    }
                });
            });
        });
    }

    setupEventListeners() {
        // Room switching
        document.querySelectorAll('.room-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const room = btn.dataset.room;
                this.switchRoom(room);
            });
        });

        // Time advancement
        document.getElementById('advanceTime').addEventListener('click', () => {
            this.advanceTime();
        });

        // Audio toggle
        document.getElementById('toggleAudio').addEventListener('click', () => {
            const isEnabled = window.museumAudio.toggle();
            const label = document.querySelector('.audio-label');
            const icon = document.querySelector('.audio-icon');

            label.textContent = isEnabled ? 'Sound: ON' : 'Sound: OFF';
            icon.textContent = isEnabled ? '🔊' : '🔇';
        });
    }

    switchRoom(roomName) {
        this.currentRoom = roomName;

        // Update UI
        document.querySelectorAll('.room-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.room === roomName) {
                btn.classList.add('active');
            }
        });

        // Update room canvas class
        const canvas = document.getElementById('currentRoom');
        canvas.className = 'room-canvas';
        canvas.classList.add(`${roomName}-hall`);

        // Load room's artifacts
        this.loadRoomArtifacts(roomName);

        // Play transition sound
        if (window.museumAudio && window.museumAudio.isEnabled) {
            window.museumAudio.playChime(330, 0.1);
        }
    }

    loadRoomArtifacts(roomName) {
        const room = this.rooms[roomName];

        // Clear all slots
        document.querySelectorAll('.artifact-slot').forEach(slot => {
            slot.innerHTML = '';
            slot.removeAttribute('data-placed-artifact');
            slot.classList.remove('has-artifact', 'compatible-glow', 'chaos-glow');
        });

        // Place artifacts in slots
        room.slots.forEach((artifactId, index) => {
            if (artifactId) {
                const slotNum = index + 1;
                this.renderArtifactInSlot(artifactId, slotNum.toString());
            }
        });

        // Recalculate compatibility
        this.updateCompatibility();
    }

    placeArtifactInSlot(artifactId, slotNumber) {
        const slotIndex = parseInt(slotNumber) - 1;
        const room = this.rooms[this.currentRoom];

        // Update state
        room.slots[slotIndex] = artifactId;

        // Render artifact
        this.renderArtifactInSlot(artifactId, slotNumber);

        // Play placement sound
        const artifact = ARTIFACTS[artifactId];
        if (window.museumAudio && window.museumAudio.isEnabled) {
            window.museumAudio.playPlacementSound(artifact.category);
        }

        // Update compatibility and state
        this.updateCompatibility();
        this.updateMuseumState();

        // Record in history
        this.history.push({
            day: this.day,
            time: this.timeOfDay,
            action: 'placed',
            artifact: artifactId,
            room: this.currentRoom,
            slot: slotNumber
        });
    }

    removeArtifactFromSlot(slotNumber) {
        const slotIndex = parseInt(slotNumber) - 1;
        const room = this.rooms[this.currentRoom];

        // Update state
        room.slots[slotIndex] = null;

        // Play removal sound
        if (window.museumAudio && window.museumAudio.isEnabled) {
            window.museumAudio.playRemovalSound();
        }

        // Update compatibility
        this.updateCompatibility();
        this.updateMuseumState();
    }

    renderArtifactInSlot(artifactId, slotNumber) {
        const artifact = ARTIFACTS[artifactId];
        const slot = document.querySelector(`[data-slot="${slotNumber}"]`);

        slot.innerHTML = `<div class="placed-artifact" draggable="true">${artifact.icon}</div>`;
        slot.dataset.placedArtifact = artifactId;
        slot.classList.add('has-artifact');
    }

    updateCompatibility() {
        const room = this.rooms[this.currentRoom];
        const placedArtifacts = room.slots.filter(a => a !== null);

        if (placedArtifacts.length < 2) {
            this.currentCompatibility = { score: 0, type: 'neutral', normalizedScore: 50 };
            this.clearGlowEffects();
            return;
        }

        // Calculate compatibility
        const compatibility = calculateCompatibility(...placedArtifacts);
        this.currentCompatibility = compatibility;

        // Update harmony level
        this.harmonyLevel = compatibility.normalizedScore;

        // Apply visual effects
        this.applyCompatibilityEffects(compatibility.type);

        // Update audio atmosphere
        if (window.museumAudio && window.museumAudio.isEnabled) {
            window.museumAudio.updateAtmosphere(compatibility.type);
        }

        // Update room description
        const description = getRoomDescription(room.slots, compatibility);
        document.getElementById('roomDescription').textContent = description;
    }

    applyCompatibilityEffects(compatibilityType) {
        const slots = document.querySelectorAll('.artifact-slot[data-placed-artifact]');

        // Clear existing effects
        this.clearGlowEffects();

        // Apply new effects
        slots.forEach(slot => {
            if (compatibilityType === 'harmonious') {
                slot.classList.add('compatible-glow');
            } else if (compatibilityType === 'chaotic' || compatibilityType === 'dissonant') {
                slot.classList.add('chaos-glow');
            }
        });

        // Update ambient light
        const ambientLight = document.querySelector('.ambient-light');
        const shadowPatterns = document.querySelector('.shadow-patterns');

        switch(compatibilityType) {
            case 'harmonious':
                ambientLight.style.opacity = '0.5';
                ambientLight.style.background = 'radial-gradient(circle, rgba(100, 200, 180, 0.3) 0%, transparent 60%)';
                shadowPatterns.style.background = 'linear-gradient(180deg, transparent 0%, rgba(100, 200, 180, 0.1) 100%)';
                break;
            case 'chaotic':
                ambientLight.style.opacity = '0.3';
                ambientLight.style.background = 'radial-gradient(circle, rgba(220, 80, 80, 0.3) 0%, transparent 60%)';
                shadowPatterns.style.background = 'linear-gradient(180deg, transparent 0%, rgba(220, 80, 80, 0.2) 100%)';
                break;
            case 'dissonant':
                ambientLight.style.opacity = '0.25';
                shadowPatterns.style.background = 'linear-gradient(180deg, transparent 0%, rgba(42, 58, 63, 0.3) 100%)';
                break;
            default:
                ambientLight.style.opacity = '0.3';
                ambientLight.style.background = 'radial-gradient(circle, #f4e4c1 0%, transparent 60%)';
                shadowPatterns.style.background = 'linear-gradient(180deg, transparent 0%, rgba(42, 58, 63, 0.2) 100%)';
        }
    }

    clearGlowEffects() {
        document.querySelectorAll('.artifact-slot').forEach(slot => {
            slot.classList.remove('compatible-glow', 'chaos-glow');
        });
    }

    updateMuseumState() {
        // Update state display
        const stateElement = document.getElementById('museumState');
        const harmonyFill = document.getElementById('harmonyLevel');

        if (this.currentCompatibility) {
            const type = this.currentCompatibility.type;
            stateElement.textContent = type.charAt(0).toUpperCase() + type.slice(1);

            // Change color based on state
            const colors = {
                harmonious: '#7b9b7f',
                curious: '#d17a3a',
                dissonant: '#8a8f8a',
                chaotic: '#d15050',
                neutral: '#7b9b7f'
            };

            stateElement.style.color = colors[type] || colors.neutral;
        }

        // Update harmony bar
        harmonyFill.style.width = `${this.harmonyLevel}%`;

        // Update visitor count display
        document.getElementById('visitorCount').textContent = this.visitorCount;
        document.getElementById('currentDay').textContent = `Day ${this.day}`;
    }

    advanceTime() {
        if (this.timeOfDay === 'morning') {
            // Transition to night
            this.timeOfDay = 'night';
            document.getElementById('timeOfDay').textContent = 'Night';
            document.getElementById('advanceTime').textContent = 'Advance to Morning →';

            // Visual transition
            document.body.style.background = 'linear-gradient(180deg, #4a5f7a 0%, #2a3a4f 100%)';

            // Audio transition
            if (window.museumAudio && window.museumAudio.isEnabled) {
                window.museumAudio.transitionToNight();
            }

            // Museum "rearranges" - subtle effect
            this.nightRearrangement();

        } else {
            // Transition to morning (new day)
            this.timeOfDay = 'morning';
            this.day++;

            document.getElementById('timeOfDay').textContent = 'Morning';
            document.getElementById('advanceTime').textContent = 'Advance to Night →';

            // Visual transition
            document.body.style.background = 'linear-gradient(180deg, #a8c5d1 0%, #d4d9d4 100%)';

            // Audio transition
            if (window.museumAudio && window.museumAudio.isEnabled) {
                window.museumAudio.transitionToMorning();
            }

            // Generate visitor feedback
            this.generateVisitorFeedback();
        }
    }

    nightRearrangement() {
        // Subtle visual effect - artifacts shimmer
        const placedArtifacts = document.querySelectorAll('.placed-artifact');

        placedArtifacts.forEach((artifact, index) => {
            setTimeout(() => {
                artifact.style.animation = 'none';
                setTimeout(() => {
                    artifact.style.animation = '';
                    artifact.classList.add('rotating');
                    setTimeout(() => {
                        artifact.classList.remove('rotating');
                    }, 600);
                }, 10);
            }, index * 200);
        });

        // Play mysterious sound
        if (window.museumAudio && window.museumAudio.isEnabled) {
            setTimeout(() => {
                window.museumAudio.playWhisper(2, 0.04);
            }, 500);
        }
    }

    generateVisitorFeedback() {
        const room = this.rooms[this.currentRoom];
        const placedArtifacts = room.slots.filter(a => a !== null);

        if (placedArtifacts.length === 0) {
            this.addVisitorLogEntry('"Still empty. Still waiting."', '— The Curator');
            return;
        }

        // Calculate visitors based on harmony
        const newVisitors = Math.floor(Math.random() * 10) +
                           Math.floor(this.harmonyLevel / 10);
        this.visitorCount += newVisitors;

        // Generate log entry
        const entry = generateVisitorLogEntry(room.slots, this.currentCompatibility);
        this.addVisitorLogEntry(entry);

        // Sometimes add multiple entries for higher harmony
        if (this.currentCompatibility.type === 'harmonious' && Math.random() > 0.5) {
            setTimeout(() => {
                const extraEntry = generateVisitorLogEntry(room.slots, this.currentCompatibility);
                this.addVisitorLogEntry(extraEntry);
            }, 1000);
        }

        this.updateMuseumState();
    }

    addVisitorLogEntry(text, author = null) {
        const container = document.getElementById('visitorEntries');

        const entry = document.createElement('div');
        entry.className = 'log-entry';

        const parts = text.split('—');
        const entryText = parts[0].trim();
        const entryAuthor = parts[1] ? `— ${parts[1].trim()}` : (author || '— Anonymous');

        entry.innerHTML = `
            <p class="entry-text">${entryText}</p>
            <span class="entry-author">${entryAuthor}</span>
        `;

        container.appendChild(entry);

        // Auto-scroll to latest
        container.scrollTop = container.scrollHeight;

        // Limit to last 20 entries
        const entries = container.querySelectorAll('.log-entry');
        if (entries.length > 20) {
            entries[0].remove();
        }

        // Play notification sound
        if (window.museumAudio && window.museumAudio.isEnabled) {
            window.museumAudio.playChime(523.25, 0.06);
        }
    }

    // Save/Load functionality (using localStorage)
    saveMuseum() {
        const saveData = {
            day: this.day,
            timeOfDay: this.timeOfDay,
            visitorCount: this.visitorCount,
            harmonyLevel: this.harmonyLevel,
            rooms: this.rooms,
            history: this.history
        };

        localStorage.setItem('museumSave', JSON.stringify(saveData));
        console.log('Museum saved');
    }

    loadMuseum() {
        const saveData = localStorage.getItem('museumSave');

        if (saveData) {
            const data = JSON.parse(saveData);

            this.day = data.day;
            this.timeOfDay = data.timeOfDay;
            this.visitorCount = data.visitorCount;
            this.harmonyLevel = data.harmonyLevel;
            this.rooms = data.rooms;
            this.history = data.history;

            this.loadRoomArtifacts(this.currentRoom);
            this.updateMuseumState();

            console.log('Museum loaded');
            return true;
        }

        return false;
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Create global instances
    window.museumState = new MuseumState();
    window.museumAudio = museumAudio; // From audio.js
    window.museumInteractions = museumInteractions; // From interactions.js

    // Initialize museum
    window.museumState.initialize();

    // Auto-save every 30 seconds
    setInterval(() => {
        window.museumState.saveMuseum();
    }, 30000);

    // Try to load saved state
    window.museumState.loadMuseum();

    console.log('The Curator is ready');
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MuseumState;
}
