// World 6 Screen - Taman Mawar
// Theme: Rose garden after rain with huruf mati (dead consonants)
// Educational: Huruf mati consonants

export default class World6Screen {
    constructor(game) {
        this.game = game;
        this.currentMission = 1;
        this.currentBeat = 0;
        this.hurufMati = ['p', 'b', 't', 'd', 'k', 'g', 'c', 'j', 'm', 'n', 'ng', 'h'];
        this.currentHurufIndex = 0;
        this.isStoryPlaying = true;

        this.storyBeats = [
            {
                speaker: 'ALBAR',
                text: 'Taman indah setelah hujan!',
                expression: 'wonder',
                pose: 'spreading-arms',
                character: 'albar'
            },
            {
                speaker: 'WANA',
                text: 'Bunga tapi ada bahaya!',
                expression: 'worried',
                pose: 'hand-on-chest',
                character: 'wana'
            },
            {
                speaker: 'LABA',
                text: 'Waspada! Ini huruf mati!',
                expression: 'alert',
                pose: 'pointing',
                character: 'laba'
            }
        ];
    }

    init(worldId, missionId) {
        this.currentMission = parseInt(missionId.split('.')[1]) || 1;
        this.currentBeat = 0;
        this.isStoryPlaying = true;

        this._renderWorld6Scene();
    }

    _renderWorld6Scene() {
        const app = document.getElementById('game-root');
        if (!app) return;

        app.dataset.world = '6';
        app.dataset.theme = 'taman-mawar';
        app.dataset.readingMode = 'LISTEN';

        app.innerHTML = '';
        this._createWorldHeader(app);

        const mainContent = document.createElement('div');
        mainContent.className = 'screen world-screen';
        mainContent.id = 'world-6-scene';
        app.appendChild(mainContent);

        this._renderCurrentState(mainContent);
    }

    _createWorldHeader(app) {
        const header = document.createElement('div');
        header.className = 'world-header';
        header.innerHTML = `<h1>Dunia 6: Taman Mawar</h1><p>Baca dengan hati-hati di taman bunga</p>`;
        app.appendChild(header);
    }

    _renderCurrentState(mainContent) {
        const worldConfig = this.game.getWorldConfig(6);
        const mission = worldConfig?.missions[this.currentMission - 1];

        if (!mission) {
            this._renderWorld6Complete(mainContent);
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
                <button class="btn-primary" onclick="window.game.nextMission('6.1')">Mulai Petualangan</button>
            </div>
        `;
        mainContent.appendChild(missionSection);

        if (this.currentMission === 1) {
            this._startMission6(mainContent);
        }
    }

    _getMissionIntro(mission) {
        const intros = {
            '6.1': 'Albar, Wana, dan Laba tiba di taman bunga setelah hujan. Bunga mekar dengan indah, tetapi tak lalulintas bahaya yang tersembunyi. Huruf mati yang tersembunyi di antara petal bunga harus dibaca dengan benar untuk melindungi grup dari bahaya. Ayo baca dengan hati-hati!',
        };
        return intros[mission.id] || 'Selamat datang di Taman Mawar!';
    }

    _startMission6(mainContent) {
        this._showStoryBeat(mainContent, 0);
    }

    _showStoryBeat(mainContent, beatIndex) {
        if (beatIndex >= this.storyBeats.length) {
            this._startLesson6(mainContent);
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
                    style="background-image: url(https://via.placeholder.com/50/2c5f38/fff?text=MA);"></div>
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

    _startLesson6(mainContent) {
        const lessonDiv = document.createElement('div');
        lessonDiv.className = 'lesson-screen';
        lessonDiv.innerHTML = `
            <div class="lesson-header">
                <h2>Langkah 1: Huruf Mati</h2>
                <p>Huruf yang membutuhkan vokal untuk berbicara</p>
            </div>
            <div class="lesson-content" style="min-height: auto; padding: 1rem; text-align: center;">
                <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; margin: 1rem 0;">
                    ${this.hurufMati.map(h => `<span class="huruf-mati" data-huruf="${h}">${h}</span>`).join('')}
                </div>
                <p style="text-align: center; margin: 1rem 0; color: #666;">
                    Huruf mati: p, b, t, d, k, g, c, j, m, n, ng, h
                </p>
                <button class="btn-primary" style="width: auto; margin: 0.5rem;">
                    Dengar & Baca
                </button>
            </div>
        `;

        const hurufSpans = lessonDiv.querySelectorAll('.huruf-mati');
        hurufSpans.forEach(span => {
            span.addEventListener('click', (e) => {
                const huruf = e.target.dataset.huruf;
                this._onHurufClick(huruf, lessonDiv);
            });
        });

        const readBtn = lessonDiv.querySelector('button');
        if (readBtn) {
            readBtn.addEventListener('click', () => {
                this._startReadingPractice6(lessonDiv);
            });
        }

        mainContent.innerHTML = '';
        mainContent.appendChild(lessonDiv);
    }

    _onHurufClick(huruf, lessonDiv) {
        this.game.audioManager.playReading(huruf);

        const hurufSpans = lessonDiv.querySelectorAll('.huruf-mati');
        hurufSpans.forEach(s => {
            s.style.background = 'transparent';
            s.style.color = '#264653';
        });
        const clicked = lessonDiv.querySelector(`.huruf-mati[data-huruf="${huruf}"]`);
        if (clicked) {
            clicked.style.background = '#2a9d8f';
            clicked.style.color = 'white';
        }

        this.game.contentRegistry.updateMastery(huruf, 'syllable', 'PRACTICED');
    }

    _startReadingPractice6(mainContent) {
        const hurufMati = ['p', 'b', 't', 'd', 'k', 'g', 'c', 'j', 'm', 'n', 'ng', 'h'];
        let currentIndex = 0;

        const practiceDiv = document.createElement('div');
        practiceDiv.className = 'lesson-screen';
        practiceDiv.innerHTML = `
            <div class="lesson-header">
                <h2>Latihan Huruf Mati</h2>
                <p>Dengarkan dan pilih huruf yang benar</p>
            </div>
            <div id="reading-practice-area6" class="lesson-content" style="min-height: auto; padding: 1rem; text-align: center;">
                <div id="practice-syllable6" style="font-size: 3rem; font-weight: bold; margin: 1rem 0;"></div>
                <p id="practice-instruction6" style="color: #666; margin: 1rem 0;">
                    Tekan tombol di bawah untuk memulai
                </p>
            </div>
            <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 1rem;">
                <button id="btn-listen6" class="btn-secondary">Dengarkan</button>
                <button id="btn-check6" class="btn-primary">Cek</button>
            </div>
        `;

        mainContent.innerHTML = '';
        mainContent.appendChild(practiceDiv);

        this.practiceDiv = practiceDiv;
        this.syllableDisplay = document.getElementById('practice-syllable6');
        this.instructionDisplay = document.getElementById('practice-instruction6');

        this._updatePracticeDisplay6(hurufMati[currentIndex]);

        this._addReadingEventListeners6(hurufMati[currentIndex]);

        setInterval(() => {
            currentIndex = (currentIndex + 1) % hurufMati.length;
            this._updatePracticeDisplay6(hurufMati[currentIndex]);
        }, 5000);
    }

    _addReadingEventListeners6(initialVowel) {
        if (document._penaa_r6_reading_handlers) return;
        document._penaa_r6_reading_handlers = true;

        const handleReadingMode = (e) => {
            const mode = e.detail.mode;
            const contentId = e.detail.contentId;

            if (!this.instructionDisplay || !this.syllableDisplay) return;

            switch (mode) {
                case 'LISTEN':
                    this.instructionDisplay.textContent = 'Sudah mendengarkan? Pilih huruf yang benar!';
                    this.game.audioManager.playReading(contentId);
                    break;
                case 'REPEAT':
                    this.instructionDisplay.textContent = 'Bagus! Sekarang cek!';
                    this.game.audioManager.playReading(contentId);
                    break;
                case 'READ':
                    this.instructionDisplay.textContent = 'Masukkan pilihannya';
                    this._showReadingInput6();
                    break;
                case 'CHECK':
                    break;
            }
        };

        document.addEventListener('reading-mode-change', handleReadingMode);
    }

    _showReadingInput6() {
        const container = this.syllableDisplay.parentElement;
        if (!container) return;

        const oldInput = container.querySelector('.reading-input-6');
        if (oldInput) oldInput.remove();

        const readingInput = document.createElement('input');
        readingInput.type = 'text';
        readingInput.className = 'reading-input-6';
        readingInput.placeholder = 'Contoh: p';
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

    _updatePracticeDisplay6(syllable) {
        if (this.syllableDisplay) {
            this.syllableDisplay.textContent = syllable;
            this.syllableDisplay.style.opacity = '0';
            setTimeout(() => {
                this.syllableDisplay.style.opacity = '1';
            }, 50);
        }
    }

    _renderWorld6Complete(mainContent) {
        mainContent.innerHTML = `
            <div class="reward-area">
                <h2>🎉 Selamat!</h2>
                <p>Anda telah menyelesaikan Dunia 6: Taman Mawar</p>
                <p>Semua huruf mati terpelajari</p>
                <button class="btn-primary" onclick="window.game.startWorld7()">Lanjut ke Dunia 7</button>
            </div>
        `;
    }
}