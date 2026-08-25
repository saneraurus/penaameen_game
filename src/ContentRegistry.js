// ContentRegistry.js
// Central registry for all game content, reading data, and educational materials
// All content is data-driven and traceable to source documents

class ContentRegistry {
    constructor() {
        this.syllables = {};
        this.words = {};
        this.sentences = {};
        this.stories = {};
        this.lessons = {};
        this.worlds = {};
        this.miniGames = {};
        this.auditLog = [];
    }

    // Register syllable data with full traceability
    registerSyllable(id, data) {
        this.syllables[id] = {
            id,
            ...data,
            masteryState: 'DISCOVERED', // DISCOVERED, PRACTICED, MASTERED
            lastAccessed: null,
            timesPracticed: 0
        };
        this.auditLog.push({
            type: 'syllableRegister',
            id,
            timestamp: new Date().toISOString()
        });
    }

    // Register word data with traceability
    registerWord(id, data) {
        this.words[id] = {
            id,
            ...data,
            masteryState: 'DISCOVERED',
            lastAccessed: null,
            timesPracticed: 0
        };
        this.auditLog.push({
            type: 'wordRegister',
            id,
            timestamp: new Date().toISOString()
        });
    }

    // Register sentence data
    registerSentence(id, data) {
        this.sentences[id] = {
            id,
            ...data,
            masteryState: 'DISCOVERED'
        };
    }

    // Register story data
    registerStory(id, data) {
        this.stories[id] = {
            id,
            ...data,
            unlocked: false
        };
    }

    // Register world data
    registerWorld(worldId, data) {
        this.worlds[worldId] = {
            id: worldId,
            ...data,
            status: 'LOCKED', // LOCKED, AVAILABLE, IN_PROGRESS, COMPLETED
            currentMission: 1,
            completedMissions: [],
            stars: 0
        };
    }

    // Get syllable by ID
    getSyllable(id) {
        return this.syllables[id] || null;
    }

    // Get word by ID
    getWord(id) {
        return this.words[id] || null;
    }

    // Get all syllables in a world
    getWorldSyllables(worldId) {
        // Would be implemented with world-specific data
        return [];
    }

    // Get all words in a world
    getWorldWords(worldId) {
        // Would be implemented with world-specific data
        return [];
    }

    // Update mastery state
    updateMastery(id, type, state) {
        // type: 'syllable' | 'word' | 'sentence'
        let record;
        if (type === 'syllable') {
            record = this.syllables[id];
            if (record) record.masteryState = state;
        } else if (type === 'word') {
            record = this.words[id];
            if (record) record.masteryState = state;
        } else if (type === 'sentence') {
            record = this.sentences[id];
            if (record) record.masteryState = state;
        }
        if (record) record.lastAccessed = new Date().toISOString();
    }

    // Check if syllable is mastered
    isMastered(id, type = 'syllable') {
        let record;
        if (type === 'syllable') record = this.syllables[id];
        else if (type === 'word') record = this.words[id];
        else if (type === 'sentence') record = this.sentences[id];

        return record && record.masteryState === 'MASTERED';
    }

    // Get audit log
    getAuditLog() {
        return this.auditLog;
    }

    // Get all content stats
    getStats() {
        return {
            syllableCount: Object.keys(this.syllables).length,
            wordCount: Object.keys(this.words).length,
            sentenceCount: Object.keys(this.sentences).length,
            worldCount: Object.keys(this.worlds).length,
            masteryCount: {
                discovered: this.countByState('DISCOVERED'),
                practiced: this.countByState('PRACTICED'),
                mastered: this.countByState('MASTERED')
            }
        };
    }

    countByState(state) {
        let count = 0;
        Object.values(this.syllables).forEach(s => { if (s.masteryState === state) count++; });
        Object.values(this.words).forEach(w => { if (w.masteryState === state) count++; });
        Object.values(this.sentences).forEach(s => { if (s.masteryState === state) count++; });
        return count;
    }
}

export default ContentRegistry;