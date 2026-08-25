// ReadingEngine.js
// Core reading system with four modes: LISTEN, REPEAT, READ, CHECK
// Preserves the educational design from the specification

class ReadingEngine {
    constructor(contentRegistry, gameState, audioManager) {
        this.contentRegistry = contentRegistry;
        this.gameState = gameState;
        this.audioManager = audioManager;
        this.currentMode = 'LISTEN'; // LISTEN, REPEAT, READ, CHECK
        this.currentContentId = null;
        this.currentSyllableBreakdown = [];
        this.listenerIndex = 0;
        this.userInput = '';
        this.success = null;
        this.attempts = 0;
        this.maxAttempts = 3;
    }

    // Set reading mode and load content
    setMode(mode, contentId) {
        this.currentMode = mode;
        this.currentContentId = contentId;
        this.listenerIndex = 0;
        this.userInput = '';
        this.success = null;
        this.attempts = 0;

        const record = this._getRecord(contentId);
        if (!record) {
            console.error(`Content not found: ${contentId}`);
            return;
        }

        this.currentSyllableBreakdown = this._computeBreakdown(record);
        this._triggerModeChange();
    }

    _getRecord(contentId) {
        // Check syllables first, then words, then sentences
        const syll = this.contentRegistry.getSyllable(contentId);
        if (syll) return { type: 'syllable', ...syll };

        const word = this.contentRegistry.getWord(contentId);
        if (word) return { type: 'word', ...word };

        const sent = this.contentRegistry.getSentence(contentId);
        if (sent) return { type: 'sentence', ...sent };

        return null;
    }

    _computeBreakdown(record) {
        if (record.type === 'syllable') {
            // Syllable breakdown - e.g., "da" -> ["da"]
            return [record.id];
        } else if (record.type === 'word') {
            // Word breakdown into syllables - e.g., "dara" -> ["da", "ra"] or ["da"]
            // Based on the source design: two-stage syllable → whole-word approach
            const wordId = record.id;
            // Look up the constituent syllables from the source
            // For "dara", the syllables would be from the word's composition
            return this._breakWordIntoSyllables(wordId);
        }
        return [];
    }

    _breakWordIntoSyllables(wordId) {
        // Map known words to their syllable components
        // This is based on the source educational progression
        const syllableMap = {
            'dara': ['da', 'ra'],
            'ada': ['a', 'da'],
            'dada': ['da', 'da'],
            'raja': ['ra', 'ja'],
            'jaya': ['ja', 'ya'],
            'raya': ['ra', 'ya'],
            'maya': ['ma', 'ya'],
            'daya': ['da', 'ya'],
            'maka': ['ma', 'ka'],
            'raka': ['ra', 'ka'],
            'kaya': ['ka', 'ya'],
            'hama': ['ha', 'ma'],
            'mama': ['ma', 'ma'],
            'maha': ['ma', 'ha'],
            'rama': ['ra', 'ma'],
            'kara': ['ka', 'ra'],
            'kaka': ['ka', 'ka'],
            'hara': ['ha', 'ra'],
            'jaka': ['ja', 'ka'],
            'kala': ['ka', 'la'],
            'baka': ['ba', 'ka'],
            'sana': ['sa', 'na'],
            'lama': ['la', 'ma'],
            'nasa': ['na', 'sa'],
            'wana': ['wa', 'na'],
            'saka': ['sa', 'ka'],
            'bata': ['ba', 'ta'],
            'mana': ['ma', 'na'],
            'basa': ['ba', 'sa'],
            'nana': ['na', 'na'],
            'nama': ['na', 'ma'],
            'tawa': ['ta', 'wa'],
            'bawa': ['ba', 'wa'],
            'kata': ['ka', 'ta'],
            'kasa': ['ka', 'sa'],
            'sama': ['sa', 'ma'],
            'mata': ['ma', 'ta']
        };

        return syllableMap[wordId] || [wordId];
    }

    _triggerModeChange() {
        const app = document.getElementById('game-root');
        if (app) {
            app.dataset.readingMode = this.currentMode;
        }
        const event = new CustomEvent('reading-mode-change', {
            detail: { mode: this.currentMode, contentId: this.currentContentId }
        });
        document.dispatchEvent(event);
    }

    // LISTEN mode - demonstrate the audio
    listen() {
        this.audioManager.playReading(this.currentContentId);
        this.listenerIndex = 1; // signal that model voice played
        this._onListenComplete();
    }

    _onListenComplete() {
        if (this.currentMode === 'LISTEN') {
            // Auto-transition to REPEAT after listen
            this.setMode('REPEAT', this.currentContentId);
        }
    }

    // REPEAT mode - child repeats independently
    repeat() {
        this.audioManager.playReading(this.currentContentId);
        this.attempts++;
        this._checkRepeatSuccess();
    }

    _checkRepeatSuccess() {
        // In REPEAT mode, we just play the audio and track attempts
        // Success is when child moves on (handled by UI)
        if (this.attempts >= 1 && this.currentMode === 'REPEAT') {
            // After one repeat, transition to READ mode
            this.setMode('READ', this.currentContentId);
        }
    }

    // READ mode - child interacts with text
    read(userInput) {
        this.userInput = userInput || this.userInput;
        this.attempts++;

        // Evaluate the user's reading interaction
        this.success = this._evaluateRead();

        if (this.currentMode === 'READ' && this.attempts >= 1) {
            // Move to CHECK mode
            this.setMode('CHECK', this.currentContentId);
        }
    }

    _evaluateRead() {
        const record = this._getRecord(this.currentContentId);
        if (!record) return { correct: false, feedback: 'Content not found' };

        const user = this.userInput.toLowerCase().trim();
        const expected = record.id.toLowerCase();

        if (user === expected) {
            return {
                correct: true,
                feedback: 'Bagus! Selamat!', // Good! Great!
                masteryUpdate: 'PRACTICED'
            };
        } else if (user.length > 0) {
            return {
                correct: false,
                feedback: 'Coba lagi', // Try again
                retry: true
            };
        }

        return { correct: false, feedback: 'Silakan coba', retry: true };
    }

    // CHECK mode - game evaluates interaction
    check() {
        // This is where the CHECK mode processes the result
        // The result was already computed in _evaluateRead()
        // Now we provide feedback and determine next steps

        const record = this._getRecord(this.currentContentId);
        if (!record) return;

        if (this.success && this.success.correct) {
            // Mastery achieved
            this.contentRegistry.updateMastery(this.currentContentId, 'word', this.success.masteryUpdate || 'PRACTICED');
            this.gameState.markMastered(this.currentContentId);
            this.audioManager.playCorrectSFX();
            this._onCheckSuccess();
        } else {
            // Provide feedback and retry
            this.audioManager.playWrongSFX();
            this._onCheckFail();
        }
    }

    _onCheckSuccess() {
        const app = document.getElementById('game-root');
        if (app) {
            app.dataset.readingSuccess = 'true';
        }
        // Auto-advance after short delay
        setTimeout(() => {
            this.setMode('LISTEN', this.currentContentId); // Cycle back or move to next
            if (app) app.dataset.readingSuccess = 'false';
        }, 2000);
    }

    _onCheckFail() {
        const app = document.getElementById('game-root');
        if (app) {
            app.dataset.readingSuccess = 'false';
        }
        // Stay in CHECK mode, allow retry
        if (this.attempts < this.maxAttempts) {
            // Allow retry
        } else {
            // Give up / hint after max attempts
            this._showHint();
        }
    }

    _showHint() {
        const record = this._getRecord(this.currentContentId);
        if (record) {
            // Show syllable breakdown as hint
            this._triggerHint(record.id);
        }
    }

    _triggerHint(syllableId) {
        const event = new CustomEvent('reading-hint', {
            detail: { syllableId, text: syllableId }
        });
        document.dispatchEvent(event);
    }

    // Get current mode
    getMode() {
        return this.currentMode;
    }

    // Get current content ID
    getContentId() {
        return this.currentContentId;
    }

    // Get syllable breakdown for UI display
    getBreakdown() {
        return this.currentSyllableBreakdown;
    }

    // Check if current unit is mastered
    isContentMastered() {
        return this.contentRegistry.isMastered(this.currentContentId, 'word');
    }
}

export default ReadingEngine;