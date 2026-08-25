// World 1 Screen - Hutan Ilmu
// Follows the story-driven loop structure as specified in the design document:
// STORY INTRO → DISCOVERY → LEARNING → GUIDED PRACTICE → MINI-GAME → READING CHALLENGE → REWARD → STORY TRANSITION → SAVE

export default class World1Screen {
    constructor(game) {
        this.game = game;
        this.currentMission = 1;
        this.currentBeat = 0;
        this.syllables = ['a', 'da', 'ra', 'ja'];
        this.currentSyllableIndex = 0;
        this.isStoryPlaying = true;
        this.practiceMode = null;

        // World 1 story beats - character-driven
        this.storyBeats = [
            {
                speaker: 'ALBAR',
                text: 'Kakak! Lihat! Cahaya di sini!',
                expression: 'excited',
                pose: 'pointing',
                character: 'albar'
            },
            {
                speaker: 'WANA',
                text: 'Wah, terlalu memikat!',
                expression: 'wonder',
                pose: 'looking-up',
                character: 'wana'
            },
            {
                speaker: 'LABA',
                text: 'Itu pemangang!',
                expression: 'curious',
                pose: 'tilting-head',
                character: 'laba'
            }
        ];

        // Practice div elements reference
        this.practiceDiv = null;
        this.syllableDisplay = null;
        this.instructionDisplay = null;
        this.readingInput = null;

        // Track added event listeners for cleanup
        this._addedReadingListeners = false;
    }

    // Initialize the world 1 screen with a specific mission
    init(worldId, missionId) {
        this.currentMission = parseInt(missionId.split('.')[1]) || 1;
        this.currentBeat = 0;
        this.isStoryPlaying = true;
        this.practiceMode = null;

        // Clean up any previous state
        this._removeReadingEventListeners();
        this._cleanupPracticeDiv();

        // Show the world 1 scene
        this._renderWorld1Scene();
    }

    _cleanupPracticeDiv() {
        // Remove any previous practice div and its contents
        const existing = document.getElementById('world-1-practice-area');
        if (existing) {
            existing.parentElement.removeChild(existing);
        }
        // Remove any reading input
        const input = document.querySelector('.reading-input');
        if (input && input.parentElement) {
            input.parentElement.removeChild(input);
        }
        this.readingInput = null;
    }

    // Render the World 1 scene
    _renderWorld1Scene() {
        const app = document.getElementById('game-root');
        if (!app) return;

        // Set world 1 theme
        app.dataset.world = '1';
        app.dataset.theme = 'hutan-ilmu';
        app.dataset.readingMode = 'LISTEN'; // Start in listen mode

        // Clear and render
        app.innerHTML = '';

        // Create header
        this._createWorldHeader(app);

        // Create main content area
        const mainContent = document.createElement('div');
        mainContent.className = 'screen world-screen';
        mainContent.id = 'world-1-scene';
        app.appendChild(mainContent);

        // Render based on current state
        this._renderCurrentState(mainContent);
    }

    _createWorldHeader(app) {
        const header = document.createElement('div');
        header.className = 'world-header';
        header.innerHTML = `
            <h1>Dunia 1: Hutan Ilmu</h1>
            <p>Mengerti bacaan dasar dengan Albar, Wana, dan Laba</p>
        `;
        app.appendChild(header);
    }

    _renderCurrentState(mainContent) {
        const worldConfig = this.game.getWorldConfig(1);

        // Determine what to show based on current mission and progress
        const mission = worldConfig?.missions[this.currentMission - 1];

        if (!mission) {
            // All missions complete
            this._renderWorld1Complete(mainContent);
            return;
        }

        // Show mission title and intro
        const missionSection = document.createElement('div');
        missionSection.className = 'lesson-screen';
        missionSection.innerHTML = `
            <div class="world-header">
                <h2>${mission.title}</h2>
            </div>
            <div class="lesson-content">
                <p>${this._getMissionIntro(mission)}</p>
            </div>
            <div style="text-align: center; margin-top: 2rem;">
                <button class="btn-primary" onclick="window.game.nextMission('1.1')">Mulai Petualangan</button>
            </div>
        `;
        mainContent.appendChild(missionSection);

        // Initialize first mission if this is the start
        if (this.currentMission === 1) {
            this._startMission1(mainContent);
        }
    }

    _getMissionIntro(mission) {
        const intros = {
            '1.1': 'Albar, Wana, dan Laba sedang berkemah di Hutan Ilmu. Tiba-tiba, mereka menemukan cahaya magis yang menghilang. Anak harus membantu mereka menemukan bacaan rahasia untuk melanjutkan perjalanan.',
            '1.2': 'Setelah menemukan suku kata dasar, sekarang kita berlatih membaca kombin kata yang indah di hutan ini. Setiap kata membawa hikayah rahasia.',
            '1.3': 'Lanskap hutan semakin indah. Kata-kata baru menanti untuk kita temui. Bisa baca semua suku kata yang telah kita pelajari?',
            '1.4': 'Hutan Ilmu penuh dengan mistis. Kata-kata yang telah kita baca menumbuhkan ilmu di hati kita. Sekarang coba bacakan kata-kata baru!',
            '1.5': 'Petualangan di Hutan Ilmu sudah mencapai titik terberat. Semua suku kata dan kata yang kita pelajari kini digunakan untuk mengakhiri misteri. Bisa membaca semua?'
        };
        return intros[mission.id] || 'Selamat datang di Hutan Ilmu!';
    }

    _startMission1(mainContent) {
        // Start with story introduction
        this._showStoryBeat(mainContent, 0);
    }

    _showStoryBeat(mainContent, beatIndex) {
        if (beatIndex >= this.storyBeats.length) {
            // Story intro complete, start lesson
            this._startLesson(mainContent);
            return;
        }

        const beat = this.storyBeats[beatIndex];
        const mainDiv = document.createElement('div');

        // Create dialogue panel
        mainDiv.innerHTML = `
            <div style="position: fixed; bottom: 0; left: 0; right: 0; 
                        background: linear-gradient(transparent, #1a1a2e);
                        padding: 1rem 2rem; color: white; font-family: inherit;
                        z-index: 100; height: 80px; display: flex; align-items: center;">
                <div style="width: 50px; height: 50px; border-radius: 50%; 
                            overflow: hidden; margin-right: 1rem; background: #eee; 
                            flex-shrink: 0; border: 3px solid #fff;"
                    style="background-image: url(https://via.placeholder.com/50/4A90E2/fff?text=AL);"></div>
                <div style="flex: 1; min-width: 0;">
                    <div style="font-weight: bold; font-size: 1rem; margin-bottom: 0.2rem;">${beat.speaker}</div>
                    <div></div>
                </div>
            </div>
        `;

        // Character gets emphasis
        mainDiv.firstElementChild.classList.add('character-emphasis');

        mainContent.appendChild(mainDiv);

        // Auto-advance story after delay
        setTimeout(() => {
            // Remove the dialogue div
            if (mainDiv.parentElement) {
                mainContent.removeChild(mainDiv);
            }
            this._showStoryBeat(mainContent, beatIndex + 1);
        }, 3000);
    }

    _startLesson(mainContent) {
        // Story intro complete, start lesson proper
        // Introduce the syllables a, da, ra, ja

        const lessonDiv = document.createElement('div');
        lessonDiv.className = 'lesson-screen';
        lessonDiv.innerHTML = `
            <div class="lesson-header">
                <h2>Langkah 1: Menemukan Suku Kata</h2>
                <p>Ayo baca bersama Albar, Wana, dan Laba</p>
            </div>
            <div class="lesson-content" style="min-height: auto; padding: 1rem; text-align: center;">
                <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; margin: 1rem 0;">
                    <span class="lesson-syllable" data-syllable="a">a</span>
                    <span class="lesson-syllable" data-syllable="da">da</span>
                    <span class="lesson-syllable" data-syllable="ra">ra</span>
                    <span class="lesson-syllable" data-syllable="ja">ja</span>
                </div>
                <p style="text-align: center; margin: 1rem 0; color: #666;">
                    Empat suku kata dasar: a, da, ra, ja
                </p>
                <button class="btn-primary" style="width: auto; margin: 0.5rem;">
                    Dengar & Baca
                </button>
            </div>
        `;

        // Add click handlers for syllables
        const syllableSpans = lessonDiv.querySelectorAll('.lesson-syllable');
        syllableSpans.forEach(span => {
            span.addEventListener('click', (e) => {
                const syllable = e.target.dataset.syllable;
                this._onSyllableClick(syllable, lessonDiv);
            });
        });

        // Button handler - starts reading practice
        const readBtn = lessonDiv.querySelector('button');
        if (readBtn) {
            readBtn.addEventListener('click', () => {
                this._startReadingPractice(lessonDiv);
            });
        }

        mainContent.innerHTML = '';
        mainContent.appendChild(lessonDiv);
    }

    _onSyllableClick(syllable, lessonDiv) {
        // Play the syllable audio via the game's audio manager
        this.game.audioManager.playReading(syllable);

        // Highlight the clicked syllable
        const syllableSpans = lessonDiv.querySelectorAll('.lesson-syllable');
        syllableSpans.forEach(s => {
            s.style.background = 'transparent';
            s.style.color = '#264653';
        });
        // Find and highlight the clicked one
        const clicked = lessonDiv.querySelector(`.lesson-syllable[data-syllable="${syllable}"]`);
        if (clicked) {
            clicked.style.background = '#2a9d8f';
            clicked.style.color = 'white';
        }

        // Update content registry mastery
        this.game.contentRegistry.updateMastery(syllable, 'syllable', 'PRACTICED');
    }

    _startReadingPractice(mainContent) {
        // Start the reading practice mode
        // Cycle through syllables: a → da → ra → ja

        this.currentSyllableIndex = 0;

        // Clean up any previous practice div
        this._cleanupPracticeDiv();

        // Create practice div
        const practiceDiv = document.createElement('div');
        practiceDiv.id = 'world-1-practice-area';
        practiceDiv.className = 'lesson-screen';
        practiceDiv.innerHTML = `
            <div class="lesson-header">
                <h2>Latihan Membaca: Suku Kata Pertama</h2>
                <p>Dengarkan dan ulang setelah suara model</p>
            </div>
            <div id="reading-practice-area" class="lesson-content" style="min-height: auto; padding: 1rem; text-align: center;">
                <div id="practice-syllable" style="font-size: 3rem; font-weight: bold; margin: 1rem 0;"></div>
                <p id="practice-instruction" style="color: #666; margin: 1rem 0;">
                    Tekan tombol di bawah untuk memulai
                </p>
            </div>
            <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 1rem;">
                <button id="btn-listen" class="btn-secondary">Dengarkan</button>
                <button id="btn-repeat" class="btn-secondary">Ulangi</button>
                <button id="btn-check" class="btn-primary">Cek</button>
            </div>
        `;

        mainContent.innerHTML = '';
        mainContent.appendChild(practiceDiv);

        // Store references for UI updates
        this.practiceDiv = practiceDiv;
        this.syllableDisplay = document.getElementById('practice-syllable');
        this.instructionDisplay = document.getElementById('practice-instruction');

        // Update display with first syllable
        this._updatePracticeDisplay(this.syllables[this.currentSyllableIndex]);

        // Add reading mode change listener to update UI
        this._addReadingEventListeners();

        // Auto-cycle through syllables every 5 seconds for continuous practice
        this._practiceInterval = setInterval(() => {
            this.currentSyllableIndex = (this.currentSyllableIndex + 1) % this.syllables.length;
            this._updatePracticeDisplay(this.syllables[this.currentSyllableIndex]);
        }, 5000);
    }

    _addReadingEventListeners() {
        if (this._addedReadingListeners) return;
        this._addedReadingListeners = true;

        const handleReadingMode = (e) => {
            const mode = e.detail.mode;
            const contentId = e.detail.contentId;

            if (!this.instructionDisplay || !this.syllableDisplay) return;

            // Update instruction based on mode
            switch (mode) {
                case 'LISTEN':
                    this.instructionDisplay.textContent = 'Sudah mendengarkan? Sekarang coba ulangi!';
                    // Play the audio automatically
                    this.game.audioManager.playReading(contentId);
                    break;
                case 'REPEAT':
                    this.instructionDisplay.textContent = 'Bagus! Sekarang tekan Cek';
                    this.game.audioManager.playReading(contentId);
                    break;
                case 'READ':
                    this.instructionDisplay.textContent = 'Masukkan bacaan Anda';
                    // Show input area - add text input if not already shown
                    this._showReadingInput();
                    break;
                case 'CHECK':
                    // Check mode - instruction stays, evaluation happens on input submit
                    break;
            }
        };

        document.addEventListener('reading-mode-change', handleReadingMode);
    }

    _removeReadingEventListeners() {
        if (document._penaa_reading_handlers) {
            document._penaa_reading_handlers.forEach(handler => {
                document.removeEventListener('reading-mode-change', handler);
            });
            document._penaa_reading_handlers = [];
        }
        this._addedReadingListeners = false;
    }

    _showReadingInput() {
        // Add a text input for the child to enter their reading
        if (this.readingInput) {
            // Already shown, just focus it
            if (this.readingInput.focus) this.readingInput.focus();
            return;
        }

        const container = this.syllableDisplay.parentElement;
        if (!container) return;

        // Remove old input if exists
        const oldInput = container.querySelector('.reading-input');
        if (oldInput) oldInput.remove();

        const readingInput = document.createElement('input');
        readingInput.type = 'text';
        readingInput.className = 'reading-input';
        readingInput.placeholder = 'Contoh: a';
        readingInput.style.padding = '0.5rem 1rem';
        readingInput.style.borderRadius = '20px';
        readingInput.style.border = '1px solid #ddd';
        readingInput.style.fontSize = '1rem';
        readingInput.style.width = '60%';
        readingInput.style.margin = '0.5rem auto';
        readingInput.style.display = 'block';

        this.readingInput = readingInput;
        container.appendChild(readingInput);
        readingInput.focus();

        // Handle input confirmation - Enter key
        const handleKeyPress = (e) => {
            if (e.key === 'Enter') {
                const inputVal = readingInput.value.trim().toLowerCase();
                // Step 1: Evaluate the read
                this.game.readingEngine.read(inputVal);
                // Step 2: Check the result
                this.game.readingEngine.check();
                // Remove input after check
                setTimeout(() => {
                    if (this.readingInput && this.readingInput.parentElement) {
                        this.readingInput.parentElement.removeChild(this.readingInput);
                    }
                    this.readingInput = null;
                }, 300);
            }
        };

        readingInput.addEventListener('keypress', handleKeyPress);

        // Also add a check button
        const checkBtn = document.createElement('button');
        checkBtn.textContent = 'Cek';
        checkBtn.style.padding = '0.5rem 1rem';
        checkBtn.style.borderRadius = '20px';
        checkBtn.style.background = '#2a9d8f';
        checkBtn.style.color = 'white';
        checkBtn.style.border = 'none';
        checkBtn.style.fontSize = '0.8rem';
        checkBtn.style.marginLeft = '0.5rem';
        checkBtn.addEventListener('click', () => {
            if (this.readingInput) {
                const inputVal = this.readingInput.value.trim().toLowerCase();
                this.game.readingEngine.read(inputVal);
                this.game.readingEngine.check();
                setTimeout(() => {
                    if (this.readingInput && this.readingInput.parentElement) {
                        this.readingInput.parentElement.removeChild(this.readingInput);
                    }
                    this.readingInput = null;
                }, 300);
            }
        });
        container.appendChild(checkBtn);
    }

    _updatePracticeDisplay(syllable) {
        if (this.syllableDisplay) {
            this.syllableDisplay.textContent = syllable;
            this.syllableDisplay.style.opacity = '0';
            setTimeout(() => {
                this.syllableDisplay.style.opacity = '1';
            }, 50);
        }
    }

    _renderWorld1Complete(mainContent) {
        mainContent.innerHTML = `
            <div class="reward-area">
                <h2>🎉 Selamat!</h2>
                <p>Anda telah menyelesaikan Dunia 1: Hutan Ilmu</p>
                <p>Semua suku kata dasar terpelajari: a, da, ra, ja</p>
                <p>Kata-kata: dara, ada, dada, raja</p>
                <button class="btn-primary" onclick="window.game.startWorld2()">Lanjut ke Dunia 2</button>
            </div>
        `;
    }
}