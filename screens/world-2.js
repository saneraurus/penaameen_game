// World 2 Screen - Hutan Kabut
// Theme: Foggy forest with A-I-U-E-O vowel sounds
// Story: Aadiyat carries Albar and the siblings into the foggy forest
// Danger: False light, quicksand (lumpur penghisap)
// Educational: A-I-U-E-O vowel sounds

export default class World2Screen {
    constructor(game) {
        this.game = game;
        this.currentMission = 1;
        this.currentBeat = 0;
        this.vowelSounds = ['a', 'i', 'u', 'e', 'o'];
        this.currentVowelIndex = 0;
        this.isStoryPlaying = true;

        // World 2 story beats - fog forest adventure
        this.storyBeats = [
            {
                speaker: 'AADIYAT',
                text: 'Kakak, hutan ini terlalu kabut!',
                expression: 'worried',
                pose: 'looking-around',
                character: 'aadiyat'
            },
            {
                speaker: 'ALBAR',
                text: 'Jangan takut! Aku di sini!',
                expression: 'determined',
                pose: 'chest-thump',
                character: 'albar'
            },
            {
                speaker: 'WANA',
                text: 'Di mana kita harus pergi?',
                expression: 'worried',
                pose: 'hand-on-forehead',
                character: 'wana'
            },
            {
                speaker: 'LABA',
                text: 'Cahaya! Tapi itu palsu!',
                expression: 'alert',
                pose: 'pointing',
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

    init(worldId, missionId) {
        this.currentMission = parseInt(missionId.split('.')[1]) || 1;
        this.currentBeat = 0;
        this.isStoryPlaying = true;

        // Clean up any previous state
        this._removeReadingEventListeners();
        this._cleanupPracticeDiv();

        // Show the world 2 scene
        this._renderWorld2Scene();
    }

    _cleanupPracticeDiv() {
        // Remove any previous practice div and its contents
        const existing = document.getElementById('world-2-practice-area');
        if (existing) {
            existing.parentElement.removeChild(existing);
        }
        // Remove any reading input
        const input = document.querySelector('.reading-input-2');
        if (input && input.parentElement) {
            input.parentElement.removeChild(input);
        }
        this.readingInput = null;
    }

    // Remove reading mode change listeners
    _removeReadingEventListeners() {
        // Remove any previously added reading mode change listeners
        if (document._penaa_r2_reading_handlers) {
            document._penaa_r2_reading_handlers = false;
            const handlers = document.querySelectorAll('.penaa-r2-handler');
            handlers.forEach(handler => {
                handler.removeEventListener('reading-mode-change', handler.handler);
            });
            document._penaa_r2_reading_handlers = [];
        }
    }

    // Render the World 2 scene
    _renderWorld2Scene() {
        const app = document.getElementById('game-root');
        if (!app) return;

        // Set world 2 theme
        app.dataset.world = '2';
        app.dataset.theme = 'hutan-kabut';
        app.dataset.readingMode = 'LISTEN';

        // Clear and render
        app.innerHTML = '';

        // Create header
        this._createWorldHeader(app);

        // Create main content area
        const mainContent = document.createElement('div');
        mainContent.className = 'screen world-screen';
        mainContent.id = 'world-2-scene';
        app.appendChild(mainContent);

        // Render based on current state
        this._renderCurrentState(mainContent);
    }

    _createWorldHeader(app) {
        const header = document.createElement('div');
        header.className = 'world-header';
        header.innerHTML = `
            <h1>Dunia 2: Hutan Kabut</h1>
            <p>Bermain dengan suara vokal A-I-U-E-O di hutan yang kabut</p>
        `;
        app.appendChild(header);
    }

    _renderCurrentState(mainContent) {
        const worldConfig = this.game.getWorldConfig(2);
        const mission = worldConfig?.missions[this.currentMission - 1];

        if (!mission) {
            this._renderWorld2Complete(mainContent);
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
                <button class="btn-primary" onclick="window.game.nextMission('2.1')">Mulai Petualangan</button>
            </div>
        `;
        mainContent.appendChild(missionSection);

        // Initialize first mission if this is the start
        if (this.currentMission === 1) {
            this._startMission2(mainContent);
        }
    }

    _getMissionIntro(mission) {
        const intros = {
            '2.1': 'Aadiyat membawa Albar dan saudara-saudaranya ke hutan kabut. Kabut tebal membuat mereka kesulitan menemukan jalan. Cahaya yang salah menyesatkan Albar. Tapi Laba menemukan benarnya. Ayo baca vokal dan selamatkan diri!',
        };
        return intros[mission.id] || 'Selamat datang di Hutan Kabut!';
    }

    _startMission2(mainContent) {
        // Start with story introduction
        this._showStoryBeat(mainContent, 0);
    }

    _showStoryBeat(mainContent, beatIndex) {
        if (beatIndex >= this.storyBeats.length) {
            // Story intro complete, start lesson
            this._startLesson2(mainContent);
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
                    style="background-image: url(https://via.placeholder.com/50/8e44ad/fff?text=AA);"></div>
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

    _startLesson2(mainContent) {
        // Story intro complete, start lesson proper
        // Introduce the vowel sounds a, i, u, e, o

        const lessonDiv = document.createElement('div');
        lessonDiv.className = 'lesson-screen';
        lessonDiv.innerHTML = `
            <div class="lesson-header">
                <h2>Langkah 1: Vokal A-I-U-E-O</h2>
                <p>Dengarkan lima suara vokal dasar</p>
            </div>
            <div class="lesson-content" style="min-height: auto; padding: 1rem; text-align: center;">
                <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; margin: 1rem 0;">
                    <span class="vowel-sound" data-vowel="a">a</span>
                    <span class="vowel-sound" data-vowel="i">i</span>
                    <span class="vowel-sound" data-vowel="u">u</span>
                    <span class="vowel-sound" data-vowel="e">e</span>
                    <span class="vowel-sound" data-vowel="o">o</span>
                </div>
                <p style="text-align: center; margin: 1rem 0; color: #666;">
                    Lima vokal dasar: a, i, u, e, o
                </p>
                <button class="btn-primary" style="width: auto; margin: 0.5rem;">
                    Dengar & Baca
                </button>
            </div>
        `;

        // Add click handlers for vowel sounds
        const vowelSpans = lessonDiv.querySelectorAll('.vowel-sound');
        vowelSpans.forEach(span => {
            span.addEventListener('click', (e) => {
                const vowel = e.target.dataset.vowel;
                this._onVowelClick(vowel, lessonDiv);
            });
        });

        // Button handler - starts reading practice
        const readBtn = lessonDiv.querySelector('button');
        if (readBtn) {
            readBtn.addEventListener('click', () => {
                this._startReadingPractice2(lessonDiv);
            });
        }

        mainContent.innerHTML = '';
        mainContent.appendChild(lessonDiv);
    }

    _onVowelClick(vowel, lessonDiv) {
        // Play the vowel audio via the game's audio manager
        this.game.audioManager.playReading(vowel);

        // Highlight the clicked vowel
        const vowelSpans = lessonDiv.querySelectorAll('.vowel-sound');
        vowelSpans.forEach(s => {
            s.style.background = 'transparent';
            s.style.color = '#264653';
        });
        // Find and highlight the clicked one
        const clicked = lessonDiv.querySelector(`.vowel-sound[data-vowel="${vowel}"]`);
        if (clicked) {
            clicked.style.background = '#2a9d8f';
            clicked.style.color = 'white';
        }

        // Update content registry mastery
        this.game.contentRegistry.updateMastery(vowel, 'syllable', 'PRACTICED');
    }

    _startReadingPractice2(mainContent) {
        // Start the reading practice mode
        // Cycle through vowels: a → i → u → e → o

        this.currentVowelIndex = 0;

        // Clean up any previous practice div
        this._cleanupPracticeDiv();

        // Create practice div
        const practiceDiv = document.createElement('div');
        practiceDiv.id = 'world-2-practice-area';
        practiceDiv.className = 'lesson-screen';
        practiceDiv.innerHTML = `
            <div class="lesson-header">
                <h2>Latihan Vokal: A-I-U-E-O</h2>
                <p>Dengarkan dan pilih vokal yang benar</p>
            </div>
            <div id="reading-practice-area2" class="lesson-content" style="min-height: auto; padding: 1rem; text-align: center;">
                <div id="practice-syllable2" style="font-size: 3rem; font-weight: bold; margin: 1rem 0;"></div>
                <p id="practice-instruction2" style="color: #666; margin: 1rem 0;">
                    Tekan tombol di bawah untuk memulai
                </p>
            </div>
            <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 1rem;">
                <button id="btn-listen2" class="btn-secondary">Dengarkan</button>
                <button id="btn-check2" class="btn-primary">Cek</button>
            </div>
        `;

        mainContent.innerHTML = '';
        mainContent.appendChild(practiceDiv);

        // Store references for UI updates
        this.practiceDiv = practiceDiv;
        this.syllableDisplay = document.getElementById('practice-syllable2');
        this.instructionDisplay = document.getElementById('practice-instruction2');

        // Update display with first vowel
        this._updatePracticeDisplay2(this.vowelSounds[this.currentVowelIndex]);

        // Add reading mode change listener to update UI
        this._addReadingEventListeners2();

        // Auto-cycle through vowels every 5 seconds for continuous practice
        this._practiceInterval = setInterval(() => {
            this.currentVowelIndex = (this.currentVowelIndex + 1) % this.vowelSounds.length;
            this._updatePracticeDisplay2(this.vowelSounds[this.currentVowelIndex]);
        }, 5000);
    }

    _addReadingEventListeners2() {
        if (this._addedReadingListeners) return;
        this._addedReadingListeners = true;

        const handleReadingMode = (e) => {
            const mode = e.detail.mode;
            const contentId = e.detail.contentId;

            if (!this.instructionDisplay || !this.syllableDisplay) return;

            // Update instruction based on mode
            switch (mode) {
                case 'LISTEN':
                    this.instructionDisplay.textContent = 'Sudah mendengarkan? Pilih vokal yang benar!';
                    // Play the audio automatically
                    this.game.audioManager.playReading(contentId);
                    break;
                case 'REPEAT':
                    this.instructionDisplay.textContent = 'Bagus! Sekarang cek!';
                    this.game.audioManager.playReading(contentId);
                    break;
                case 'READ':
                    this.instructionDisplay.textContent = 'Masukkan pilihannya';
                    // Show input area
                    this._showVowelInput2();
                    break;
                case 'CHECK':
                    // Check mode - evaluation happens on input submit
                    break;
            }
        };

        document.addEventListener('reading-mode-change', handleReadingMode);
    }

    _removeReadingEventListeners2() {
        if (document._penaa_r2_reading_handlers) {
            document._penaa_r2_reading_handlers = false;
        }
        this._addedReadingListeners = false;
    }

    _showVowelInput2() {
        // Add a text input for the child to enter their reading vowel
        if (this.readingInput) {
            // Already shown, just focus it
            if (this.readingInput.focus) this.readingInput.focus();
            return;
        }

        const container = this.syllableDisplay.parentElement;
        if (!container) return;

        // Remove old input if exists
        const oldInput = container.querySelector('.reading-input-2');
        if (oldInput) oldInput.remove();

        const readingInput = document.createElement('input');
        readingInput.type = 'text';
        readingInput.className = 'reading-input-2';
        readingInput.placeholder = 'Contoh: a';
        readingInput.style.padding = '0.5rem 1rem';
        readingInput.style.borderRadius = '20px';
        readingInput.style.border = '1px solid #ddd';
        readingInput.style.fontSize = '1rem';
        readingInput.style.width = '50%';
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

    _updatePracticeDisplay2(syllable) {
        if (this.syllableDisplay) {
            this.syllableDisplay.textContent = syllable;
            this.syllableDisplay.style.opacity = '0';
            setTimeout(() => {
                this.syllableDisplay.style.opacity = '1';
            }, 50);
        }
    }

    _renderWorld2Complete(mainContent) {
        mainContent.innerHTML = `
            <div class="reward-area">
                <h2>🎉 Selamat!</h2>
                <p>Anda telah menyelesaikan Dunia 2: Hutan Kabut</p>
                <p>Semua vokal A-I-U-E-O terpelajari</p>
                <button class="btn-primary" onclick="window.game.startWorld3()">Lanjut ke Dunia 3</button>
            </div>
        `;
    }
}