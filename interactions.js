// Museum Interaction System - Handles drag-and-drop, rotation, lighting

class MuseumInteractions {
    constructor() {
        this.draggedElement = null;
        this.draggedArtifactId = null;
        this.currentRotation = {};
        this.spotlightStates = {
            1: false,
            2: false,
            3: false
        };
    }

    initialize() {
        this.setupDragAndDrop();
        this.setupRotation();
        this.setupLighting();
        this.setupHoverEffects();
        this.setupModal();
    }

    // Drag and Drop System
    setupDragAndDrop() {
        // Make artifacts draggable
        document.addEventListener('dragstart', (e) => {
            if (e.target.classList.contains('artifact-item')) {
                this.draggedElement = e.target;
                this.draggedArtifactId = e.target.dataset.artifactId;
                e.target.classList.add('dragging');

                // Create ghost image
                const ghost = e.target.cloneNode(true);
                ghost.style.position = 'absolute';
                ghost.style.top = '-1000px';
                document.body.appendChild(ghost);
                e.dataTransfer.setDragImage(ghost, 50, 50);
                setTimeout(() => ghost.remove(), 0);
            }

            // Also handle placed artifacts
            if (e.target.classList.contains('placed-artifact')) {
                const slot = e.target.closest('.artifact-slot');
                const artifactId = slot.dataset.placedArtifact;
                this.draggedArtifactId = artifactId;
                e.target.classList.add('dragging');

                // Remove from current position
                window.museumState.removeArtifactFromSlot(slot.dataset.slot);
                e.target.remove();
            }
        });

        document.addEventListener('dragend', (e) => {
            if (this.draggedElement) {
                this.draggedElement.classList.remove('dragging');
                this.draggedElement = null;
            }
            if (e.target.classList.contains('placed-artifact')) {
                e.target.classList.remove('dragging');
            }
        });

        // Handle drop on artifact slots
        document.addEventListener('dragover', (e) => {
            const slot = e.target.closest('.artifact-slot');
            if (slot) {
                e.preventDefault(); // Allow drop
                slot.classList.add('drop-hover');
            }
        });

        document.addEventListener('dragleave', (e) => {
            const slot = e.target.closest('.artifact-slot');
            if (slot && !slot.contains(e.relatedTarget)) {
                slot.classList.remove('drop-hover');
            }
        });

        document.addEventListener('drop', (e) => {
            e.preventDefault();
            const slot = e.target.closest('.artifact-slot');

            if (slot && this.draggedArtifactId) {
                slot.classList.remove('drop-hover');
                const slotNumber = slot.dataset.slot;

                // Place artifact in slot
                window.museumState.placeArtifactInSlot(this.draggedArtifactId, slotNumber);

                this.draggedArtifactId = null;
            }
        });
    }

    // Rotation System
    setupRotation() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('placed-artifact')) {
                const artifact = e.target;
                const artifactId = artifact.closest('.artifact-slot').dataset.placedArtifact;

                // Initialize rotation if not exists
                if (!this.currentRotation[artifactId]) {
                    this.currentRotation[artifactId] = 0;
                }

                // Rotate 90 degrees
                this.currentRotation[artifactId] = (this.currentRotation[artifactId] + 90) % 360;

                // Apply rotation animation
                artifact.classList.add('rotating');
                setTimeout(() => {
                    artifact.classList.remove('rotating');
                }, 600);

                // Play rotation sound
                if (window.museumAudio && window.museumAudio.isEnabled) {
                    const category = ARTIFACTS[artifactId].category;
                    window.museumAudio.playPlacementSound(category);
                }
            }
        });
    }

    // Lighting System
    setupLighting() {
        // Right-click or long press to toggle spotlight
        document.addEventListener('contextmenu', (e) => {
            const pedestal = e.target.closest('.pedestal');
            if (pedestal) {
                e.preventDefault();
                const pedestalNum = pedestal.dataset.pedestal;
                this.toggleSpotlight(pedestalNum);
            }
        });

        // Also allow double-click for easier access
        document.addEventListener('dblclick', (e) => {
            const pedestal = e.target.closest('.pedestal');
            if (pedestal) {
                e.preventDefault();
                const pedestalNum = pedestal.dataset.pedestal;
                this.toggleSpotlight(pedestalNum);
            }
        });
    }

    toggleSpotlight(pedestalNum) {
        const spotlight = document.querySelector(`[data-spotlight="${pedestalNum}"]`);
        if (!spotlight) return;

        this.spotlightStates[pedestalNum] = !this.spotlightStates[pedestalNum];

        if (this.spotlightStates[pedestalNum]) {
            spotlight.classList.add('active');
        } else {
            spotlight.classList.remove('active');
        }

        // Play light sound
        if (window.museumAudio && window.museumAudio.isEnabled) {
            window.museumAudio.playChime(880, 0.08);
        }

        // Update shadows
        this.updateShadows();
    }

    // Hover Effects
    setupHoverEffects() {
        // Artifact collection hover
        document.addEventListener('mouseenter', (e) => {
            if (e.target.classList.contains('artifact-item')) {
                const artifactId = e.target.dataset.artifactId;
                const artifact = ARTIFACTS[artifactId];

                // Show tooltip with inscription
                this.showTooltip(e.target, artifact.inscription);
            }

            // Placed artifact hover shows full details
            if (e.target.classList.contains('placed-artifact')) {
                const slot = e.target.closest('.artifact-slot');
                const artifactId = slot.dataset.placedArtifact;
                const artifact = ARTIFACTS[artifactId];

                // Enhance glow on hover
                slot.style.filter = 'brightness(1.2)';
            }
        }, true);

        document.addEventListener('mouseleave', (e) => {
            if (e.target.classList.contains('artifact-item')) {
                this.hideTooltip();
            }

            if (e.target.classList.contains('placed-artifact')) {
                const slot = e.target.closest('.artifact-slot');
                slot.style.filter = '';
            }
        }, true);

        // Double-click artifact for full details
        document.addEventListener('dblclick', (e) => {
            if (e.target.classList.contains('artifact-item')) {
                const artifactId = e.target.dataset.artifactId;
                this.showArtifactModal(artifactId);
            }
            if (e.target.classList.contains('placed-artifact')) {
                const slot = e.target.closest('.artifact-slot');
                const artifactId = slot.dataset.placedArtifact;
                this.showArtifactModal(artifactId);
            }
        });
    }

    showTooltip(element, text) {
        // Remove existing tooltip
        this.hideTooltip();

        const tooltip = document.createElement('div');
        tooltip.className = 'artifact-tooltip';
        tooltip.textContent = text;
        tooltip.style.cssText = `
            position: fixed;
            background: rgba(42, 58, 63, 0.95);
            color: #f4e4c1;
            padding: 0.8rem 1rem;
            border-radius: 6px;
            border: 1px solid #d17a3a;
            font-size: 0.85rem;
            font-style: italic;
            max-width: 250px;
            z-index: 1000;
            pointer-events: none;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;

        document.body.appendChild(tooltip);

        // Position near element
        const rect = element.getBoundingClientRect();
        tooltip.style.left = `${rect.right + 10}px`;
        tooltip.style.top = `${rect.top}px`;

        // Store reference for cleanup
        this.currentTooltip = tooltip;
    }

    hideTooltip() {
        if (this.currentTooltip) {
            this.currentTooltip.remove();
            this.currentTooltip = null;
        }
    }

    // Modal System
    setupModal() {
        const modal = document.getElementById('artifactModal');
        const closeBtn = modal.querySelector('.modal-close');

        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });

        // ESC key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
            }
        });
    }

    showArtifactModal(artifactId) {
        const artifact = ARTIFACTS[artifactId];
        const modal = document.getElementById('artifactModal');

        document.getElementById('modalTitle').textContent = artifact.name;
        document.getElementById('modalArtifact').textContent = artifact.icon;
        document.getElementById('modalDescription').textContent = artifact.description;
        document.getElementById('modalEra').textContent = artifact.era;
        document.getElementById('modalResonance').textContent = artifact.resonance;
        document.getElementById('modalOrigin').textContent = artifact.origin;
        document.getElementById('modalInscription').textContent = artifact.inscription;

        modal.classList.remove('hidden');

        // Play mystical sound
        if (window.museumAudio && window.museumAudio.isEnabled) {
            window.museumAudio.playWhisper(1, 0.03);
        }
    }

    // Shadow rendering
    updateShadows() {
        const canvas = document.getElementById('shadowCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Get placed artifacts
        const slots = document.querySelectorAll('.artifact-slot[data-placed-artifact]');

        slots.forEach((slot, index) => {
            const artifactId = slot.dataset.placedArtifact;
            if (!artifactId) return;

            const pedestal = slot.closest('.pedestal');
            const pedestalNum = pedestal.dataset.pedestal;
            const spotlightActive = this.spotlightStates[pedestalNum];

            // Calculate shadow position
            const rect = slot.getBoundingClientRect();
            const canvasRect = canvas.getBoundingClientRect();

            const x = rect.left - canvasRect.left + rect.width / 2;
            const y = rect.top - canvasRect.top + rect.height / 2;

            // Draw shadow based on spotlight
            if (spotlightActive) {
                // Longer, more defined shadow
                ctx.fillStyle = 'rgba(42, 58, 63, 0.3)';
                ctx.beginPath();
                ctx.ellipse(x, y + 80, 40, 15, 0, 0, Math.PI * 2);
                ctx.fill();

                // Additional shadow details based on artifact
                const artifact = ARTIFACTS[artifactId];
                if (artifact.aura === 'mystical') {
                    // Mystical artifacts create interesting shadow patterns
                    ctx.fillStyle = 'rgba(107, 91, 142, 0.2)';
                    for (let i = 0; i < 5; i++) {
                        ctx.beginPath();
                        ctx.arc(
                            x + Math.cos(i * Math.PI * 2 / 5) * 60,
                            y + 100 + Math.sin(i * Math.PI * 2 / 5) * 30,
                            10,
                            0,
                            Math.PI * 2
                        );
                        ctx.fill();
                    }
                }
            } else {
                // Softer ambient shadow
                ctx.fillStyle = 'rgba(42, 58, 63, 0.15)';
                ctx.beginPath();
                ctx.ellipse(x, y + 50, 30, 10, 0, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        // Draw shadow patterns based on compatibility
        if (window.museumState && window.museumState.currentCompatibility) {
            this.drawCompatibilityShadows(ctx, canvas.width, canvas.height);
        }
    }

    drawCompatibilityShadows(ctx, width, height) {
        const compatibility = window.museumState.currentCompatibility;

        if (compatibility.type === 'harmonious') {
            // Draw interconnecting light patterns
            ctx.strokeStyle = 'rgba(100, 200, 180, 0.2)';
            ctx.lineWidth = 2;

            const slots = document.querySelectorAll('.artifact-slot[data-placed-artifact]');
            const positions = Array.from(slots).map(slot => {
                const rect = slot.getBoundingClientRect();
                const canvasRect = document.getElementById('shadowCanvas').getBoundingClientRect();
                return {
                    x: rect.left - canvasRect.left + rect.width / 2,
                    y: rect.top - canvasRect.top + rect.height / 2
                };
            });

            // Draw connecting lines
            for (let i = 0; i < positions.length - 1; i++) {
                for (let j = i + 1; j < positions.length; j++) {
                    ctx.beginPath();
                    ctx.moveTo(positions[i].x, positions[i].y);
                    ctx.lineTo(positions[j].x, positions[j].y);
                    ctx.stroke();
                }
            }

        } else if (compatibility.type === 'chaotic') {
            // Draw jagged, unsettling patterns
            ctx.strokeStyle = 'rgba(220, 80, 80, 0.25)';
            ctx.lineWidth = 3;

            for (let i = 0; i < 10; i++) {
                ctx.beginPath();
                ctx.moveTo(Math.random() * width, Math.random() * height);
                for (let j = 0; j < 5; j++) {
                    ctx.lineTo(Math.random() * width, Math.random() * height);
                }
                ctx.stroke();
            }
        }
    }

    // Continuous shadow animation
    animateShadows() {
        this.updateShadows();
        requestAnimationFrame(() => this.animateShadows());
    }
}

// Create global interactions instance
const museumInteractions = new MuseumInteractions();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MuseumInteractions;
}
