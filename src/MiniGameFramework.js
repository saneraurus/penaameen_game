// MiniGameFramework.js
// Framework for all mini-games with data-driven content
// Reuses existing mini-game framework as specified

class MiniGameFramework {
    constructor(contentRegistry, gameState, audioManager, sceneManager) {
        this.contentRegistry = contentRegistry;
        this.gameState = gameState;
        this.audioManager = audioManager;
        this.sceneManager = sceneManager;
        this.currentGame = null;
        this.miniGameConfigs = this._loadMiniGameConfigs();
    }

    _loadMiniGameConfigs() {
        return {
            // A. Pena Suci - Catch letters/sounds in correct order
            'pena-sucia': {
                type: 'letter-catch',
                narrative: 'Dapatkan suara yang benar!',
                setup: (context) => this._setupPenaSuci(context),
                evaluate: (input) => this._evaluatePenaSuci(input),
            },

            // B. Kucing Oyen - Read word → feed cake to Oyen
            'kucing-oyen': {
                type: 'word-feeding',
                narrative: 'Baca kata, beri makan Oyen!',
                setup: (context) => this._setupKucingOyen(context),
                evaluate: (input) => this._evaluateKucingOyen(input),
            },

            // C. Jejak Pencuri - Read words on footprints → follow route
            'jejak-pencuri': {
                type: 'route-following',
                narrative: 'Baca kata-kata di jejak, follow route!',
                setup: (context) => this._setupJejakPencuri(context),
                evaluate: (input) => this._evaluateJejakPencuri(input),
            },

            // D. Huruf Terbang - Select the sound being spoken
            'huruf-terbang': {
                type: 'sound-selection',
                narrative: 'Pilih huruf yang dibacakan!',
                setup: (context) => this._setupHurufTerbang(context),
                evaluate: (input) => this._evaluateHurufTerbang(input),
            },

            // E. Peti Kata - Read combination → open chest
            'peti-kata': {
                type: 'chest-opening',
                narrative: 'Baca kombinasi, buka peti!',
                setup: (context) => this._setupPetiKata(context),
                evaluate: (input) => this._evaluatePetiKata(input),
            },

            // F. Prosotan - Choose correct syllable → character slides
            'proston': {
                type: 'syllable-slide',
                narrative: 'Pilih suku kata yang benar, geser karakter!',
                setup: (context) => this._setupProston(context),
                evaluate: (input) => this._evaluateProston(input),
            },

            // G. Kejar Hiu - Reading combo controls Aadiyat's speed
            'kejar-hiu': {
                type: 'reading-speed',
                narrative: 'Baca untuk mengontrol Aadiyat!',
                setup: (context) => this._setupKearHiu(context),
                evaluate: (input) => this._evaluateKearHiu(input),
            },

            // H. Bunga Mekar - Read word → flower opens
            'bunga-mekar': {
                type: 'flower-bloom',
                narrative: 'Baca kata, bunga mekar!',
                setup: (context) => this._setupBungaMekar(context),
                evaluate: (input) => this._evaluateBungaMekar(input),
            },

            // I. Gua Kelelawar - Read → illuminate path/open cave
            'gua-kelelawar': {
                type: 'path-illumination',
                narrative: 'Baca untuk memetakan gua!',
                setup: (context) => this._setupGuaKelelawar(context),
                evaluate: (input) => this._evaluateGuaKelelawar(input),
            },
        };
    }

    // Start a mini-game by config key
    startMiniGame(configKey, context) {
        const config = this.miniGameConfigs[configKey];
        if (!config) {
            console.error(`Unknown mini-game config: ${configKey}`);
            return;
        }

        // Setup the mini-game
        config.setup(context);

        this.currentGame = configKey;
        this.sceneManager.pushScene('mini-game', { configKey });
    }

    // Evaluate input for the current mini-game
    evaluateInput(userInput) {
        if (!this.currentGame || !this.miniGameConfigs[this.currentGame]) return;

        const config = this.miniGameConfigs[this.currentGame];
        const result = config.evaluate(userInput);
        return result;
    }

    // --- Mini-Game Implementations ---

    // A. Pena Suci: Catch letters/sounds in correct order
    _setupPenaSuci(context) {
        // Setup letter/sound catching game
        // Presents syllables/words, child must catch the correct one
        context.ui = {
            type: 'pena-sucia',
            items: context.contentTarget ? this._getTargetItems(context.contentTarget) : [],
            correctIndex: Math.floor(Math.random() * (context.contentTarget ? context.contentTarget.length : 4)),
            onCorrect: () => this._onMiniGameSuccess(),
            onWrong: () => this._onMiniGameFail(),
        };
    }

    _getTargetItems(contentTarget) {
        if (!contentTarget) return [];
        // Convert content IDs to display items
        return contentTarget.map(id => ({
            id,
            text: this._getSyllableText(id),
        }));
    }

    _getSyllableText(id) {
        const syllableMap = {
            'a': 'a', 'da': 'da', 'ra': 'ra', 'ja': 'ja',
            'dara': 'dara', 'ada': 'ada', 'dada': 'dada', 'raja': 'raja',
        };
        return syllableMap[id] || id;
    }

    _evaluatePenaSuci(input) {
        // input: the index or id the child selected
        const config = this.miniGameConfigs['pena-sucia'];
        if (input === config.ui.correctIndex) {
            this._onMiniGameSuccess();
            return { success: true, type: 'correct' };
        } else {
            this._onMiniGameFail();
            return { success: false, type: 'wrong' };
        }
    }

    _onMiniGameSuccess() {
        this.audioManager.playCorrectSFX();
        this.gameState.addStars(1);
        this.sceneManager.navigateTo('reward');
    }

    _onMiniGameFail() {
        this.audioManager.playWrongSFX();
        // Gentle retry, not game over
        // Just stay in the mini-game or return to practice
    }

    // B. Kucing Oyen: Read word → feed cake to Oyen
    _setupKucingOyen(context) {
        context.ui = {
            type: 'kucing-oyen',
            wordToRead: context.contentTarget ? context.contentTarget.id : 'a',
            onFeed: () => this._onMiniGameSuccess(),
            onSkip: () => this._onMiniGameFail(),
        };
    }

    _evaluateKucingOyen(input) {
        const config = this.miniGameConfigs['kucing-oyen'];
        if (input === config.ui.wordToRead) {
            this._onMiniGameSuccess();
            return { success: true, type: 'correct' };
        } else {
            this._onMiniGameFail();
            return { success: false, type: 'wrong' };
        }
    }

    // C. Jejak Pencuri: Read words on footprints → follow route
    _setupJejakPencuri(context) {
        context.ui = {
            type: 'jejak-pencuri',
            footprints: context.contentTarget ? this._getFootprints(context.contentTarget) : [],
            currentStep: 0,
            onStepComplete: () => this._onMiniGameSuccess(),
        };
    }

    _getFootprints(words) {
        return words.map((wordId, i) => ({
            id: `footprint-${i}`,
            text: this._getSyllableText(wordId),
            correct: true, // All footprints are correct to read
        }));
    }

    _evaluateJejakPencuri(input) {
        const config = this.miniGameConfigs['jejak-pencuri'];
        // input: which footprint the child interacted with
        if (config.ui.footprints[config.ui.currentStep] && input === config.ui.footprints[config.ui.currentStep].id) {
            config.ui.currentStep++;
            if (config.ui.currentStep >= config.ui.footprints.length) {
                this._onMiniGameSuccess();
            }
            return { success: true, type: 'step' };
        }
        this._onMiniGameFail();
        return { success: false, type: 'wrong' };
    }

    // D. Huruf Terbang: Select the sound being spoken
    _setupHurufTerbang(context) {
        context.ui = {
            type: 'huruf-terbang',
            options: context.contentTarget ? this._getSoundOptions(context.contentTarget) : [],
            selected: null,
            onSelect: (choice) => this._evaluateHurufTerbang(choice),
        };
    }

    _getSoundOptions(contentTarget) {
        // Provide a choice of sounds, one is the target
        const target = contentTarget.id || 'a';
        const options = ['a', 'da', 'ra', 'ja'];
        // Shuffle and mark target
        const shuffled = [...options].sort(() => Math.random() - 0.5);
        return shuffled.map(id => ({
            id,
            text: this._getSyllableText(id),
            isTarget: id === target,
        }));
    }

    _evaluateHurufTerbang(input) {
        const config = this.miniGameConfigs['huruf-terbang'];
        const selectedOption = config.ui.options.find(o => o.id === input);
        if (selectedOption && selectedOption.isTarget) {
            this._onMiniGameSuccess();
            return { success: true, type: 'correct' };
        } else {
            this._onMiniGameFail();
            return { success: false, type: 'wrong' };
        }
    }

    // E. Peti Kata: Read combination → open chest
    _setupPetiKata(context) {
        context.ui = {
            type: 'peti-kata',
            combination: context.contentTarget ? context.contentTarget.id : 'da',
            chestLocked: true,
            onAttemptOpen: (userInput) => this._evaluatePetiKata(userInput),
        };
    }

    _evaluatePetiKata(input) {
        const config = this.miniGameConfigs['peti-kata'];
        if (input === config.ui.combination) {
            config.ui.chestLocked = false;
            this._onMiniGameSuccess();
            return { success: true, type: 'correct' };
        } else {
            // Shake chest, gentle feedback
            this.audioManager.playWrongSFX();
            return { success: false, type: 'wrong', shakeChest: true };
        }
    }

    // F. Prosotan: Choose correct syllable → character slides
    _setupProston(context) {
        context.ui = {
            type: 'proston',
            options: context.contentTarget ? this._getSyllableOptions(context.contentTarget) : [],
            selected: null,
            onSelect: (choice) => this._evaluateProston(choice),
        };
    }

    _getSyllableOptions(contentTarget) {
        const target = contentTarget.id || 'da';
        const allSyllables = ['a', 'da', 'ra', 'ja', 'ka', 'ba'];
        // Remove the target, fill rest, shuffle
        const remaining = allSyllables.filter(s => s !== target);
        const shuffled = [...remaining, target].sort(() => Math.random() - 0.5);
        return shuffled.map(id => ({
            id,
            text: this._getSyllableText(id),
            isTarget: id === target,
        }));
    }

    _evaluateProston(input) {
        const config = this.miniGameConfigs['proston'];
        const selectedOption = config.ui.options.find(o => o.id === input);
        if (selectedOption && selectedOption.isTarget) {
            this._onMiniGameSuccess();
            return { success: true, type: 'correct' };
        } else {
            this._onMiniGameFail();
            return { success: false, type: 'wrong' };
        }
    }

    // G. Kejar Hiu: Reading combo controls Aadiyat's speed
    _setupKearHiu(context) {
        context.ui = {
            type: 'kejar-hiu',
            readingTarget: context.contentTarget ? context.contentTarget.id : 'da',
            aadiyatSpeed: 1,
            onRead: (userInput) => this._evaluateKearHiu(userInput),
        };
    }

    _evaluateKearHiu(input) {
        const config = this.miniGameConfigs['kejar-hiu'];
        if (input === config.ui.readingTarget) {
            config.ui.aadiyatSpeed = 2; // Faster
            this._onMiniGameSuccess();
            return { success: true, type: 'correct' };
        } else {
            this._onMiniGameFail();
            return { success: false, type: 'wrong' };
        }
    }

    // H. Bunga Mekar: Read word → flower opens
    _setupBungaMekar(context) {
        context.ui = {
            type: 'bunga-mekar',
            wordToRead: context.contentTarget ? context.contentTarget.id : 'raja',
            flowerBloomed: false,
            onRead: (userInput) => this._evaluateBungaMekar(userInput),
        };
    }

    _evaluateBungaMekar(input) {
        const config = this.miniGameConfigs['bunga-mekar'];
        if (input === config.ui.wordToRead) {
            config.ui.flowerBloomed = true;
            this._onMiniGameSuccess();
            return { success: true, type: 'correct' };
        } else {
            this._onMiniGameFail();
            return { success: false, type: 'wrong' };
        }
    }

    // I. Gua Kelelawar: Read → illuminate path/open cave
    _setupGuaKelelawar(context) {
        context.ui = {
            type: 'gua-kelelawar',
            pathSegments: context.contentTarget ? this._getPathSegments(context.contentTarget) : [],
            currentSegment: 0,
            pathIlluminated: false,
            onReadSegment: (userInput) => this._evaluateGuaKelelawar(userInput),
        };
    }

    _getPathSegments(contentTarget) {
        // Return path segments based on reading units
        const targetId = contentTarget.id || 'a';
        return [{ id: 'segment-1', text: this._getSyllableText(targetId), illuminated: false }];
    }

    _evaluateGuaKelelawar(input) {
        const config = this.miniGameConfigs['gua-kelelawar'];
        if (config.ui.currentSegment < config.ui.pathSegments.length) {
            const segment = config.ui.pathSegments[config.ui.currentSegment];
            if (input === segment.id) {
                segment.illuminated = true;
                config.ui.currentSegment++;
                if (config.ui.currentSegment >= config.ui.pathSegments.length) {
                    this._onMiniGameSuccess();
                }
                return { success: true, type: 'segment' };
            }
        }
        this._onMiniGameFail();
        return { success: false, type: 'wrong' };
    }

    // Complete current mini-game (call after success)
    completeCurrent() {
        if (this.currentGame) {
            this.sceneManager.navigateTo('reward');
            this.currentGame = null;
        }
    }
}

export default MiniGameFramework;