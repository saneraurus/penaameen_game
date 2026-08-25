// World 8 Screen - Lembah Tiga Huruf
// Theme: Three-letter combinations valley
// Educational: swa, kha, tra, pra and diphthongs

export default class World8Screen {
    constructor(game) {
        this.game = game;
        this.currentMission = 1;
        this.currentBeat = 0;
        this.threeLetterCombos = ['swa', 'kha', 'tra', 'pra'];
        this.currentComboIndex = 0;
        this.isStoryPlaying = true;

        this.storyBeats = [
            {
                speaker: 'ALBAR',
                text: 'Lembah tiga huruf tersembunyi!',
                expression: 'excited',
                pose: 'pointing',
                character: 'albar'
            },
            {
                speaker: 'WANA',
                text: 'Kombinasi rahasia!',
                expression: 'wonder',
                pose: 'curious',
                character: 'wana'
            },
            {
                speaker: 'LABA',
                text: 'Ini kunci ke kejayaan!',
                expression: 'determined',
                pose: 'chest-thump',
                character: 'laba'
            }
        ];
    }

    init(worldId, missionId) {
        this.currentMission = parseInt(missionId.split('.')[1]) || 1;
        this.currentBeat = 0;
        this.isStoryPlaying = true;

        this._renderWorld8Scene();
    }

    _renderWorld8Scene() {
        const app = document.getElementById('game-root');
        if (!app) return;

        app.dataset.world = '8';
        app.dataset.theme = 'lembah-tiga-huruf';
        app.dataset.readingMode = 'LISTEN';

        app.innerHTML = '';
        this._createWorldHeader(app);

        const mainContent = document.createElement('div');
        mainContent.className = 'screen world-screen';
        mainContent.id = 'world-8-scene';
        app.appendChild(mainContent);

        this._renderCurrentState(mainContent);
    }

    _createWorldHeader(app) {
        const header = document.createElement('div');
        header.className = 'world-header';
        header.innerHTML = `<h1>Dunia 8: Lembah Tiga Huruf</h1><p>Menguasai kombinasi tiga huruf</p>`;
        app.appendChild(header);
    }

    _renderCurrentState(mainContent) {
        const worldConfig = this.game.getWorldConfig(8);
        const mission = worldConfig?.missions[this.currentMission - 1];

        if (!mission) {
            this._renderWorld8Complete(mainContent);
            return;
        }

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
                <button class="btn-primary" onclick="window.game.nextMission('8.1')">Mulai Petualangan</button>
            </div>
        `;
        mainContent.appendChild(missionSection);

        if (this.currentMission === 1) {
            this._startMission8(mainContent);
        }
    }

    _getMissionIntro(mission) {
        const intros = {
            '8.1': 'Albar, Wana, dan Laba menemukan lembah tersembunyi di mana tiga huruf bersembunyi di setiap pintu. Kombinasi suka, kha, tra, dan pra adalah kunci untuk membuka rahasia ke depan. Bisa membaca semua kombinasi ini?',
        };
        return intros[mission.id] || 'Selamat datang di Lembah Tiga Huruf!';
    }

    _startMission8(mainContent) {
        this._showStoryBeat(mainContent, 0);
    }

    _showStoryBeat(mainContent, beatIndex) {
        if (beatIndex >= this.storyBeats.length) {
            this._startLesson8(mainContent);
            return;
        }

        const beat = this.storyBeats[beatIndex];
        const mainDiv = document.createElement('div');

        mainDiv.innerHTML = `
            <div style="position: fixed; bottom: 0; left: 0; right: 0;
                        background: linear-gradient(transparent, #1a1a2e);
                        padding: 1rem 2rem; color: white; font-family: inherit;
                        z-index: 100; height: 80px; display: flex; align-items: center;">
                <div style="width: 50px; height: 50px; border-radius: 50%;
                            overflow: hidden; margin-right: 1rem; background: #eee;
                            flex-shrink: 0; border: 3px solid #fff;"
                    style="background-image: url(https://via.placeholder.com/50/6c7d89/fff?text=8A);"></div>
                <div style="flex: 1; min-width: 0;">
                    <div style="font-weight: bold; font-size: 1rem; margin-bottom: 0.2rem;">${beat.speaker}</div>
                    <div></div>
                </div>
            </div>
        `;

        mainDiv.firstElementChild.classList.add('character-emphasis');
        mainContent.appendChild(mainDiv);

        setTimeout(() => {
            if (mainDiv.parentElement) {
                mainContent.removeChild(mainDiv);
            }
            this._showStoryBeat(mainContent, beatIndex + 1);
        }, 3000);
    }

    _startLesson8(mainContent) {
        const lessonDiv = document.createElement('div');
        lessonDiv.className = 'lesson-screen';
        lessonDiv.innerHTML = `
            <div class="lesson-header">
                <h2>Langkah 1: Tiga Huruf Komplit</h2>
                <p>Suku kata gabungan: swa, kha, tra, pra</p>
            </div>
            <div class="lesson-content" style="min-height: auto; padding: 1rem; text-align: center;">
                <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; margin: 1rem 0;">
                    <span class="three-letter" data-combo="swa">swa</span>
                    <span class="three-letter" data-combo="kha">kha</span>
                    <span class="three-letter" data-combo="tra">tra</span>
                    <span class="three-letter" data-combo="pra">pra</span>
                </div>
                <p style="text-align: center; margin: 1rem 0; color: #666;">
                    Tiga huruf kombinasi: swa, kha, tra, pra
                </p>
                <button class="btn-primary" style="width: auto; margin: 0.5rem;">
                    Dengar & Baca
                </button>
            </div>
        `;

        const comboSpans = lessonDiv.querySelectorAll('.three-letter');
        comboSpans.forEach(span => {
            span.addEventListener('click', (e) => {
                const combo = e.target.dataset.combo;
                this._onComboClick(combo, lessonDiv);
            });
        });

        const readBtn = lessonDiv.querySelector('button');
        if (readBtn) {
            readBtn.addEventListener('click', () => {
                this._startReadingPractice8(lessonDiv);
            });
        }

        mainContent.innerHTML = '';
        mainContent.appendChild(lessonDiv);
    }

    _onComboClick(combo, lessonDiv) {
        this.game.audioManager.playReading(combo);

        const comboSpans = lessonDiv.querySelectorAll('.three-letter');
        comboSpans.forEach(s => {
            s.style.background = 'transparent';
            s.style.color = '#264653';
        });
        const clicked = lessonDiv.querySelector(`.three-letter[data-combo="${combo}"]`);
        if (clicked) {
            clicked.style.background = '#2a9d8f';
            clicked.style.color = 'white';
        }

        this.game.contentRegistry.updateMastery(combo, 'syllable', 'PRACTICED');
    }

    _startReadingPractice8(mainContent) {
        const threeLetterCombos = ['swa', 'kha', 'tra', 'pra'];
        let currentIndex = 0;

        const practiceDiv = document.createElement('div');
        practiceDiv.className = 'lesson-screen';
        practiceDiv.innerHTML = `
            <div class="lesson-header">
                <h2>Latihan: Tiga Huruf</h2>
                <p>Dengarkan dan pilih kombinasi yang benar</p>
            </div>
            <div id="reading-practice-area8" class="lesson-content" style="min-height: auto; padding: 1rem; text-align: center;">
                <div id="practice-syllable8" style="font-size: 3rem; font-weight: bold; margin: 1rem 0;"></div>
                <p id="practice-instruction8" style="color: #666; margin: 1rem 0;">
                    Tekan tombol di bawah untuk memulai
                </p>
            </div>
            <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 1rem;">
                <button id="btn-listen8" class="btn-secondary">Dengarkan</button>
                <button id="btn-check8" class="btn-primary">Cek</button>
            </div>
        `;

        mainContent.innerHTML = '';
        mainContent.appendChild(practiceDiv);

        this.practiceDiv = practiceDiv;
        this.syllableDisplay = document.getElementById('practice-syllable8');
        this.instructionDisplay = document.getElementById('practice-instruction8');

        this._updatePracticeDisplay8(threeLetterCombos[currentIndex]);

        this._addReadingEventListeners8(threeLetterCombos[currentIndex]);

        setInterval(() => {
            currentIndex = (currentIndex + 1) % threeLetterCombos.length;
            this._updatePracticeDisplay8(threeLetterCombos[currentIndex]);
        }, 5000);
    }

    _addReadingEventListeners8(initialVowel) {
        if (document._penaa_r8_reading_handlers) return;
        document._penaa_r8_reading_handlers = true;

        const handleReadingMode = (e) => {
            const mode = e.detail.mode;
            const contentId = e.detail.contentId;

            if (!this.instructionDisplay || !this.syllableDisplay) return;

            switch (mode) {
                case 'LISTEN':
                    this.instructionDisplay.textContent = 'Sudah mendengarkan? Pilih kombinasi yang benar!';
                    this.game.audioManager.playReading(contentId);
                    break;
                case 'REPEAT':
                    this.instructionDisplay.textContent = 'Bagus! Sekarang cek!';
                    this.game.audioManager.playReading(contentId);
                    break;
                case 'READ':
                    this.instructionDisplay.textContent = 'Masukkan pilihannya';
                    this._showReadingInput8();
                    break;
                case 'CHECK':
                    break;
            }
        };

        document.addEventListener('reading-mode-change', handleReadingMode);
    }

    _showReadingInput8() {
        const container = this.syllableDisplay.parentElement;
        if (!container) return;

        const oldInput = container.querySelector('.reading-input-8');
        if (oldInput) oldInput.remove();

        const readingInput = document.createElement('input');
        readingInput.type = 'text';
        readingInput.className = 'reading-input-8';
        readingInput.placeholder = 'Contoh: swa';
        readingInput.style.padding = '0.5rem 1rem';
        readingInput.style.borderRadius = '20px';
        readingInput.style.border = '1px solid #ddd';
        readingInput.style.fontSize = '1rem';
        readingInput.style.width = '50%';
        readingInput.style.margin = '0.5rem auto';
        readingInput.style.display = 'block';

        container.appendChild(readingInput);
        readingInput.focus();

        const handleKeyPress = (e) => {
            if (e.key === 'Enter') {
                const inputVal = readingInput.value.trim().toLowerCase();
                this.game.readingEngine.read(inputVal);
                this.game.readingEngine.check();
                setTimeout(() => {
                    if (readingInput.parentElement) {
                        readingInput.parentElement.removeChild(readingInput);
                    }
                }, 300);
            }
        };
        readingInput.addEventListener('keypress', handleKeyPress);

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
                }, 300);
            }
        });
        container.appendChild(checkBtn);
    }

    _updatePracticeDisplay8(syllable) {
        if (this.syllableDisplay) {
            this.syllableDisplay.textContent = syllable;
            this.syllableDisplay.style.opacity = '0';
            setTimeout(() => {
                this.syllableDisplay.style.opacity = '1';
            }, 50);
        }
    }

    _renderWorld8Complete(mainContent) {
        mainContent.innerHTML = `
            <div class="reward-area">
                <h2>🎉 Selamat!</h2>
                <p>Anda telah menyelesaikan Dunia 8: Lembah Tiga Huruf</p>
                <p>Semua kombinasi tiga huruf terpelajari</p>
                <button class="btn-primary" onclick="window.game.startFinal()">Mulai Akhir!</button>
            </div>
        `;
    }
}