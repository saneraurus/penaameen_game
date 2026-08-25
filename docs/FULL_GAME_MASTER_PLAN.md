# Bermain Bisa Membaca - FULL GAME MASTER PLAN

## PROJECT IDENTITY
- **Title**: Bermain Bisa Membaca (BBM) "Petualangan Trio Anak Sultan: Mencari Permata yang Hilang"
- **Platform**: HTML5 / WebApp - Responsive desktop + mobile
- **Target Age**: Early readers (children learning to read Indonesian)
- **Core Philosophy**: Story-driven adventure where reading is the tool to progress, not worksheets

## COMPLETE GAME PROGRESSION STRUCTURE

### World Map Progression
```
OPENING → WORLD 1 (HUTAN ILMU) → WORLD 2 (HUTAN KABUT) → WORLD 3 (PONDOK PENCURI)
→ WORLD 4 (GOA BAWAH LAUT) → WORLD 5 (TAMAN BUNGA) → WORLD 6 (TAMAN MAWAR)
→ WORLD 7 (GUNUNG / LEMBAH ILMU) → WORLD 8 (LEMBAH TIGA HURUF) → FINAL (GUA KELELAWAR)
→ SI SERAKAH → PUSAKA KERAJAAN → ENDING → CERTIFICATE / COMPLETION
```

### World Themes & Educational Progression

| World | Theme | Educational Focus |
|-------|-------|-------------------|
| 1 | Hutan Ilmu | Basic syllables: a, da, ra, ja → dara, ada, dada, raja |
| 2 | Hutan Kabut | A-I-U-E-O vowel sounds |
| 3 | Pondok Pencuri | p / b / c, d / n / g |
| 4 | Goa Bawah Laut | Transfer sounds |
| 5 | Taman Bunga | ng / ny |
| 6 | Taman Mawar | Huruf mati |
| 7 | Gunung / Lembah Ilmu | _ng |
| 8 | Lembah Tiga Huruf | swa, kha, tra, pra + diphthongs |
| Final | Gua Kelelawar | Apply all accumulated reading ability |

### Complete Mission Structure (per world)
Each world follows this STORY-DRIVEN LOOP:

1. **STORY INTRO** - Short animated scene introducing the mission
2. **DISCOVERY** - Magical event or clue discovery
3. **LEARNING** - Lesson screen with syllable/word introduction
4. **GUIDED PRACTICE** - Interactive reading practice
5. **MINI-GAME** - Narrative-context mini-game (varied per world)
6. **READING CHALLENGE** - Contextual reading task
7. **REWARD** - Character reaction + Kitab unlock
8. **STORY TRANSITION** - Continuing the narrative
9. **SAVE PROGRESS** - Save current state

### Mini-Game Library
Available mini-games (chosen based on narrative context):

- **A. Pena Suci** - Catch letters/sounds in correct order
- **B. Kucing Oyen** - Read word → feed cake to Oyen
- **C. Jejak Pencuri** - Read words on footprints → follow route
- **D. Huruf Terbang** - Select the sound being spoken
- **E. Peti Kata** - Read combination → open chest
- **F. Prosotan** - Choose correct syllable → character slides
- **G. Kejar Hiu** - Reading combo controls Aadiyat's speed
- **H. Bunga Mekar** - Read word → flower opens
- **I. Gua Kelelawar** - Read → illuminate path/open cave

### Character System
**Main Characters** (all need generated artwork):
- **ALBAR** - Leader, brave
- **WANA** - Observant, curious
- **LABA** - Playful, energetic
- **AADIYAT** - Royal mount, strong
- **PENE SUCI** - Magical artifact, guide
- **SULTAN MUHAJIR** - Ruler, wise
- **SI SERAKA** - Antagonist

**Character Emotion States**: idle, happy, excited, worried, surprised, sad, determined, thinking, celebrating, speaking, listening, scared, angry, victorious

### Educational Content Progression

#### WORLD 1: Hutan Ilmu
- **Syllables**: a, da, ra, ja
- **Word Groups**: dara, ada, dada, raja
- **Additional**: jaya, raya, maya, daya, maka, raka, kaya, ada, hama, mama, maha, dara, rama, kara, kaka, hara, jaka, raja, haya, kala, baka, sana, lama, nasa, wana, saka, bata, mana, basa, maka, nana, nama, tawa, bawa, kata, kasa, sama, mata
- **Progression**: Discovery → Practice → Blending → Mini-game → Reading → Reward

#### WORLD 2: Hutan Kabut
- **Focus**: A-I-U-E-O vowel sounds
- **Story**: Aadiyat carries group into foggy forest; false light leads to danger; lumpur penghisap (quick sand); real magical light appears
- **Danger Themes**: Fog, false light, quicksand, danger, escape

#### WORLD 3: Pondok Pencuri
- **Focus**: p / b / c, d / n / g
- **Story**: Follow thief's footprints → old wooden hut → thief appears → conflict → thief escapes → bag remains → new letters discovered
- **Mini-games**: Jejak Pencuri, Peti Kata, Kucing Oyen, Pena Suci

#### WORLD 4: Goa Bawah Laut
- **Focus**: Transfer sounds
- **Story**: Aadiyat runs across water → shark chase → enter cave → Pena Suci discovers knowledge
- **Reading helps survival**: Reading challenges affect escape

#### WORLD 5: Taman Bunga
- **Focus**: NG / NY
- **Content**: ga/nga, gi/ngi, gu/ngu, ge/nge, go/ngo, ya/nya, yi/nyi, yu/nyu, ye/nyo, yo/nyo
- **Mini-game**: Bunga Mekar (read word → flower opens)

#### WORLD 6: Taman Mawar
- **Focus**: HURUF MATI
- **Story**: Garden after rain, beautiful but dangerous → Pena Suci discovers knowledge
- **Challenge**: Navigating dangerous garden through reading

#### WORLD 7: Gunung / Lembah Ilmu
- **Focus**: _NG patterns
- **Environment**: Wind, mountain, valley, echo, sound discovery
- **Challenge**: Read to unlock routes

#### WORLD 8: Lembah Tiga Huruf
- **Focus**: Three-letter combinations: swa, kha, tra, pra
- **Diphthong material** from source
- **Mastery feel**: Late-game mastery world
- **Challenge**: Increasing difficulty with hints/retries

#### FINAL WORLD: Gua Kelelawar
- **Payoff sequence**: Enter bat cave → discover darkness → use Pena Suci → read to illuminate → avoid obstacles → discover Si Serakah → final confrontation → reading challenge → unlock key → open treasure → reveal royal pusaka → escape → royal palace → Sultan celebration → pusaka restored → characters celebrate → player acknowledged → Kitab opens → all knowledge appears → final page unlocks → certificate → celebration animation → final music

### UI/UX Specifications
- **Visual Style**: Children's picture book fantasy, warm cinematic lighting, expressive faces, strong silhouettes
- **Color Palette**: Parchment, warm gold, forest green, magical cyan, deep brown, soft cream
- **Typography**: Rounded, friendly, high readability, child-friendly, large enough for early readers
- **No emojis** as character art - must use generated illustrations/raster artwork
- **One primary objective per screen**

### Audio System
- **Voice**: Warm, clear, slow, friendly, articulated - NOT robotic TTS
- **Two-stage syllable → whole-word approach** for every reading unit
- **Music adaptive** by environment (palace, forest, fog, pondok, underwater, garden, cave, ending)
- **SFX**: Pena Suchi whoosh+sparkle, correct chime, wrong soft boop, unlock click→whoosh→sparkle, Oyen nom-nom→meow, Aadiyat hoof/gallop, Peti latch→open→magical burst, Pusaka deep magical reveal

### Reading System Modes
1. **LISTEN** - Teacher/model voice demonstrates
2. **REPEAT** - Child can repeat independently
3. **READ** - Child interacts with text
4. **CHECK** - Game evaluates interaction

### Save System
- Saved data: child nickname, avatar, current world, current mission, completed missions, completed lessons, mastered units, stars, Kitab pages, world unlocks, settings
- Save after meaningful progress
- Never punish by losing progress
- Local persistence only

### Accessibility
- Reduced motion support
- Audio replay
- Clear contrast
- Large controls
- Non-color-only feedback
- Safe retry
- Simple instructions

### Content Architecture
- All content data-driven via JSON
- world JSON, lesson JSON, syllable JSON, word JSON, sentence JSON, story JSON, challenge JSON
- Audio manifest, asset manifest
- Never hardcode educational content into scene classes
- Every item traceable: source → world → mission → lesson → content ID → audio → visual → challenge → mastery state

### Testing Requirements
- Minimum tests: content loading, story progression, lesson progression, reading progression, mini-game completion, reward, Kitab unlock, save, world unlock, next-world transition
- Full flow: START → WORLD 1 → WORLD 2 → WORLD 3 → WORLD 4 → WORLD 5 → WORLD 6 → WORLD 7 → WORLD 8 → FINAL → ENDING → CERTIFICATE
- No broken transitions, no duplicate rewards, no lost progress

### Certificate
- **Style**: ROYAL CERTIFICATE OF READING ADVENTURE
- **Contents**: Child nickname, completion title, stars, worlds completed, date, Albar/Wana/Laba artwork, royal seal, Pena Suci, Kitab
- Feel earned, not generic

### Kitab Ilmu (Knowledge Archive)
- Visual representation of child's journey
- States: DISCOVERED, PRACTICED, MASTERED
- Contains: syllables, words, sentences, story passages
- Unlocks every discovered reading unit

### Emotional Arc
- BEGINNING: Curiosity
- WORLD 1: Wonder
- WORLD 2: Mystery
- WORLD 3: Danger
- WORLD 4: Adventure
- WORLD 5: Joy
- WORLD 6: Tension
- WORLD 7: Mastery
- WORLD 8: Confidence
- FINAL: Danger + climax
- ENDING: Relief + pride + celebration

### Development Phases
- **PHASE A**: Audit existing project
- **PHASE B**: Upgrade character system
- **PHASE C**: Upgrade story/dialogue system
- **PHASE D**: Upgrade generated visual assets
- **PHASE E**: Finish World 1
- **PHASE F**: World 2
- **PHASE G**: World 3
- **PHASE H**: World 4
- **PHASE I**: World 5
- **PHASE J**: World 6
- **PHASE K**: World 7
- **PHASE L**: World 8
- **PHASE M**: Final World
- **PHASE N**: Ending + Certificate
- **PHASE O**: Full QA

### Definition of Done
Complete when all checks pass:
- Opening, player profile, home, world map all work
- Worlds 1-8 all complete and functional
- Final world + Si Serakah sequence works
- Pusaka recovery, ending, certificate, kitab all work
- Save/reload, audio, story voice, character dialogue/emphasis work
- Generated artwork exists (no emoji/SVG placeholders)
- Responsive mobile + desktop
- Accessibility + reduced motion
- All source learning material traceable
- No silently omitted content
- All worlds use same engine architecture
- World progression works
- Automated tests pass
- Production build passes

### Image Generation Pipeline
- Character sheets: front / 3-quarter view
- Poses: idle, happy, speaking, surprised, worried, celebrating, action pose
- Environments: Royal Palace, Hutan Ilmu, Hutan Kabut, Pondok Pencuri, Goa Bawah Laut, Taman Bunga, Taman Mawar, Gunung/Lembah Ilmu, Lembah Tiga Huruf, Gua Kelelawar
- Environment layers: background, midground, foreground, particles, lighting, interactive props

## CONTENT TRACEABILITY REQUIREMENT
Every educational item must trace:
SOURCE → WORLD → MISSION → LESSON → CONTENT ID → AUDIO → VISUAL → CHALLENGE → MASTERY STATE

Do not break existing tests. Maintain traceability documentation.