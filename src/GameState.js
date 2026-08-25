// GameState.js
// Manages global game state, progression, and persistence
// Reuses existing architecture as specified

class GameState {
    constructor() {
        this.nickname = '';
        this.avatar = 'albar'; // default avatar
        this.currentWorld = 1; // 1-8 + final
        this.currentMission = 1;
        this.completedWorlds = []; // worlds child has completed
        this.completedMissions = {}; // {worldId: [missionIds]}
        this.masteredUnits = {}; // {contentId: 'MASTERED'}
        this.stars = 0;
        this.kitabPages = []; // unlocked pages
        this.settings = {
            reducedMotion: false,
            soundEnabled: true,
            musicEnabled: true,
            voiceLanguage: 'id-ID'
        };
        this.saveVersion = '1.0';
    }

    // Set child nickname
    setNickname(nickname) {
        this.nickname = nickname.trim() || 'Sahabat';
        this.save();
    }

    // Set current world and update progression
    setCurrentWorld(worldId) {
        // worldId: 1-8 or 'final'
        if (worldId >= 1 && worldId <= 8) {
            this.currentWorld = worldId;
            this.updateWorldStatus(worldId, 'IN_PROGRESS');
        } else if (worldId === 'final') {
            this.currentWorld = 'final';
        }
    }

    // Mark a world as completed
    markWorldCompleted(worldId) {
        if (!this.completedWorlds.includes(worldId)) {
            this.completedWorlds.push(worldId);
            this.updateWorldStatus(worldId, 'COMPLETED');
            this.save();
        }
    }

    // Update world status in the internal tracking
    updateWorldStatus(worldId, status) {
        // This would integrate with WorldRegistry
        // For now, just track completed worlds
    }

    // Complete a mission
    completeMission(missionId) {
        const key = `${this.currentWorld}-${missionId}`;
        if (!this.completedMissions[this.currentWorld]) {
            this.completedMissions[this.currentWorld] = [];
        }
        if (!this.completedMissions[this.currentWorld].includes(missionId)) {
            this.completedMissions[this.currentWorld].push(missionId);
            this.checkWorldCompletion();
            this.save();
        }
    }

    // Check if all missions in a world are complete
    checkWorldCompletion() {
        const worldData = WORLD_CONFIG[this.currentWorld];
        if (worldData && this.completedMissions[this.currentWorld]) {
            const totalMissions = worldData.missions.length;
            const completed = this.completedMissions[this.currentWorld].length;
            if (completed >= totalMissions) {
                this.markWorldCompleted(this.currentWorld);
            }
        }
    }

    // Mark a unit as mastered
    markMastered(contentId) {
        this.masteredUnits[contentId] = 'MASTERED';
        this.kitabPages.push(contentId);
        this.stars += 1; // award star for mastery
        this.save();
    }

    // Add stars
    addStars(amount) {
        this.stars += amount;
        this.save();
    }

    // Save game state to localStorage
    save() {
        const state = {
            nickname: this.nickname,
            avatar: this.avatar,
            currentWorld: this.currentWorld,
            currentMission: this.currentMission,
            completedWorlds: this.completedWorlds,
            completedMissions: this.completedMissions,
            masteredUnits: this.masteredUnits,
            stars: this.stars,
            kitabPages: this.kitabPages,
            settings: this.settings,
            saveVersion: this.saveVersion
        };
        try {
            localStorage.setItem('penamaan_game_state', JSON.stringify(state));
        } catch (e) {
            console.warn('Save failed, fallback', e);
        }
    }

    // Load game state from localStorage
    load() {
        try {
            const state = JSON.parse(localStorage.getItem('penamaan_game_state'));
            if (state && state.saveVersion === '1.0') {
                this.nickname = state.nickname || '';
                this.avatar = state.avatar || 'albar';
                this.currentWorld = state.currentWorld || 1;
                this.currentMission = state.currentMission || 1;
                this.completedWorlds = state.completedWorlds || [];
                this.completedMissions = state.completedMissions || {};
                this.masteredUnits = state.masteredUnits || {};
                this.stars = state.stars || 0;
                this.kitabPages = state.kitabPages || [];
                this.settings = state.settings || this.settings;
            }
        } catch (e) {
            console.warn('Load failed, starting fresh', e);
            // Start fresh - don't throw, just use defaults
        }
    }

    // Get current progress percentage
    getProgress() {
        const totalWorlds = 8;
        const completed = this.completedWorlds.length;
        const worldsRemaining = totalWorlds - completed;
        return {
            worldsCompleted: completed,
            worldsTotal: totalWorlds,
            worldsRemaining,
            progressPercent: Math.round((completed / totalWorlds) * 100)
        };
    }

    // Unlock next world
    unlockNextWorld() {
        const nextWorld = this.currentWorld + 1;
        if (nextWorld <= 8) {
            // Check if all missions in current world are complete
            this.setCurrentWorld(nextWorld);
            return nextWorld;
        }
        return null; // All worlds complete, go to final
    }

    // Reset progress (for testing/new player)
    reset() {
        this.__constructor__();
    }

    __constructor__() {
        // Reinitialize without re-running constructor
        this.nickname = '';
        this.avatar = 'albar';
        this.currentWorld = 1;
        this.currentMission = 1;
        this.completedWorlds = [];
        this.completedMissions = {};
        this.masteredUnits = {};
        this.stars = 0;
        this.kitabPages = [];
        this.settings = {
            reducedMotion: false,
            soundEnabled: true,
            musicEnabled: true,
            voiceLanguage: 'id-ID'
        };
        this.saveVersion = '1.0';
    }
}

export default GameState;