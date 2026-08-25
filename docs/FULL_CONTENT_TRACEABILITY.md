# Bermain Bisa Membaca - CONTENT TRACEABILITY DOCUMENT

## Purpose
Map every educational item from source documents through to gameplay implementation, ensuring no content is silently omitted or rewritten.

## Source Documents Authority
1. ACM KOMIK FIX Gamifikasi.docx
2. BBM_Game_Design_Document_Step_1-8.pdf
3. BBM_Game_Design_Document_Step_1-8.docx
4. All existing JSON content
5. world-01.json, main-story.json
6. syllables.json, words.json, sentences.json
7. All architecture specs (TECH_ARCHITECTURE.md through EVENT_SYSTEM_SPEC.md)

## Traceability Framework: SOURCE → WORLD → MISSION → LESSON → GAMEPLAY → READING → REWARD → STORY

### WORLD 1: HUTAN ILMU

| Source Item | World | Mission | Lesson/Content ID | Audio | Visual | Challenge | Mastery State |
|-------------|-------|---------|-------------------|-------|--------|-----------|---------------|
| a (syllable) | 1 | 1.1 | SYL_a | da audio | Character illustration | Guided practice | DISCOVERED → PRACTICED → MASTERED |
| da (syllable) | 1 | 1.1 | SYL_da | da audio | Character illustration | Guided practice | DISCOVERED → PRACTICED → MASTERED |
| ra (syllable) | 1 | 1.1 | SYL_ra | ra audio | Character illustration | Guided practice | DISCOVERED → PRACTICED → MASTERED |
| ja (syllable) | 1 | 1.1 | SYL_ja | ja audio | Character illustration | Guided practice | DISCOVERED → PRACTICED → MASTERED |
| dara (word) | 1 | 1.1 | WORD_dara | d-a-r-a concatenated | Illustration of dara | Blending mini-game | DISCOVERED → PRACTICED → MASTERED |
| ada (word) | 1 | 1.1 | WORD_ada | a-d-a concatenated | Illustration of ada | Blending mini-game | DISCOVERED → PRACTICED → MASTERED |
| dada (word) | 1 | 1.1 | WORD_dada | d-a-d-a concatenated | Illustration of dada | Blending mini-game | DISCOVERED → PRACTICED → MASTERED |
| raja (word) | 1 | 1.1 | WORD_raja | r-a-j-a concatenated | Illustration of raja | Blending mini-game | DISCOVERED → PRACTICED → MASTERED |
| jaya (word) | 1 | 1.2 | WORD_jaya | j-a-y-a concatenated | Illustration of jaya | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| raya (word) | 1 | 1.2 | WORD_raya | r-a-y-a concatenated | Illustration of raya | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| maya (word) | 1 | 1.2 | WORD_maya | m-a-y-a concatenated | Illustration of maya | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| daya (word) | 1 | 1.2 | WORD_daya | d-a-y-a concatenated | Illustration of daya | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| maka (word) | 1 | 1.3 | WORD_maka | m-a-k-a concatenated | Illustration of maka | Reading challenge + mini-game | DISCOVERED → PRACTICED → MASTERED |
| raka (word) | 1 | 1.3 | WORD_raka | r-a-k-a concatenated | Illustration of raka | Reading challenge + mini-game | DISCOVERED → PRACTICED → MASTERED |
| kaya (word) | 1 | 1.3 | WORD_kaya | k-a-y-a concatenated | Illustration of kaya | Reading challenge + mini-game | DISCOVERED → PRACTICED → MASTERED |
| hama (word) | 1 | 1.3 | WORD_hama | h-a-m-a concatenated | Illustration of hama | Reading challenge + mini-game | DISCOVERED → PRACTICED → MASTERED |
| mama (word) | 1 | 1.3 | WORD_mama | m-a-m-a concatenated | Illustration of mama | Reading challenge + mini-game | DISCOVERED → PRACTICED → MASTERED |
| maha (word) | 1 | 1.3 | WORD_maha | m-a-h-a concatenated | Illustration of maha | Reading challenge + mini-game | DISCOVERED → PRACTICED → MASTERED |
| dara (repeat) | 1 | 1.3 | WORD_dara_repeat | d-a-r-a | Illustration | Reinforcement | DISCOVERED → PRACTICED → MASTERED |
| rama (word) | 1 | 1.4 | WORD_rama | r-a-m-a concatenated | Illustration of rama | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| kara (word) | 1 | 1.4 | WORD_kara | k-a-r-a concatenated | Illustration of kara | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| kaka (word) | 1 | 1.4 | WORD_kaka | k-a-k-a concatenated | Illustration of kaka | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| hara (word) | 1 | 1.4 | WORD_hara | h-a-r-a concatenated | Illustration of hara | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| jaka (word) | 1 | 1.4 | WORD_jaka | j-a-k-a concatenated | Illustration of jaka | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| raja (repeat) | 1 | 1.4 | WORD_raja_repeat | r-a-j-a | Illustration | Reinforcement | DISCOVERED → PRACTICED → MASTERED |
| kala (word) | 1 | 1.5 | WORD_kala | k-a-l-a concatenated | Illustration of kala | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| baka (word) | 1 | 1.5 | WORD_baka | b-a-k-a concatenated | Illustration of baka | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| sana (word) | 1 | 1.5 | WORD_sana | s-a-n-a concatenated | Illustration of sana | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| lama (word) | 1 | 1.5 | WORD_lama | l-a-m-a concatenated | Illustration of lama | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| nasa (word) | 1 | 1.5 | WORD_nasa | n-a-s-a concatenated | Illustration of nasa | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| wana (word) | 1 | 1.5 | WORD_wana | w-a-n-a concatenated | Illustration of wana | Reading challenge (Wana character connection) | DISCOVERED → PRACTICED → MASTERED |
| saka (word) | 1 | 1.5 | WORD_saka | s-a-k-a concatenated | Illustration of saka | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| bata (word) | 1 | 1.5 | WORD_bata | b-a-t-a concatenated | Illustration of bata | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| mana (word) | 1 | 1.5 | WORD_mana | m-a-n-a concatenated | Illustration of mana | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| basa (word) | 1 | 1.5 | WORD_basa | b-a-s-a concatenated | Illustration of basa | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| nana (word) | 1 | 1.5 | WORD_nana | n-a-n-a concatenated | Illustration of nana | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| nama (word) | 1 | 1.5 | WORD_nama | n-a-m-a concatenated | Illustration of nama | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| tawa (word) | 1 | 1.5 | WORD_tawa | t-a-w-a concatenated | Illustration of tawa | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| bawa (word) | 1 | 1.5 | WORD_bawa | b-a-w-a concatenated | Illustration of bawa | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| kata (word) | 1 | 1.5 | WORD_kata | k-a-t-a concatenated | Illustration of kata | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| kasa (word) | 1 | 1.5 | WORD_kasa | k-a-s-a concatenated | Illustration of kasa | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| sama (word) | 1 | 1.5 | WORD_sama | s-a-m-a concatenated | Illustration of sama | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| mata (word) | 1 | 1.5 | WORD_mata | m-a-t-a concatenated | Illustration of mata | Reading challenge | DISCOVERED → PRACTICED → MASTERED |

### WORLD 2: HUTAN KABUT

| Source Item | World | Mission | Content ID | Audio | Visual | Challenge | Mastery State |
|-------------|-------|---------|------------|-------|--------|-----------|---------------|
| A-I-U-E-O vowel sounds | 2 | 2.1 | VOWEL_A, VOWEL_I, VOWEL_U, VOWEL_E, VOWEL_O | Each vowel clear audio | Forest fog visuals | Pena Suci mini-game | DISCOVERED → PRACTICED → MASTERED |
| ... (all A-I-U-E-O patterns) | 2 | ... | ... | ... | ... | ... | ... |

### WORLD 3: PONDOK PENCURI

| Source Item | World | Mission | Content ID | Audio | Visual | Challenge | Mastery State |
|-------------|-------|---------|------------|-------|--------|-----------|---------------|
| p / b / c | 3 | 3.1 | CONSONANT_p, CONSONANT_b, CONSONANT_c | Hard consonant audio | Old hut illustration | Jejak Pencuri mini-game | DISCOVERED → PRACTICED → MASTERED |
| d / n / g | 3 | 3.1 | CONSONANT_d, CONSONANT_n, CONSONANT_g | Hard consonant audio | Old hut illustration | Jejak Pencuri mini-game | DISCOVERED → PRACTICED → MASTERED |
| ... (thief story content) | 3 | ... | ... | ... | ... | ... | ... |

### WORLD 4: GOA BAWAH LAUT

| Source Item | World | Mission | Content ID | Audio | Visual | Challenge | Mastery State |
|-------------|-------|---------|------------|-------|--------|-----------|---------------|
| Transfer sounds | 4 | 4.1 | SOUND_transfer_1, SOUND_transfer_2 | Transfer sound audio | Underwater cave | Pena Suci / Kejar Hiu | DISCOVERED → PRACTICED → MASTERED |
| ... | 4 | ... | ... | ... | ... | ... | ... |

### WORLD 5: TAMAN BUNGA

| Source Item | World | Mission | Content ID | Audio | Visual | Challenge | Mastery State |
|-------------|-------|---------|------------|-------|--------|-----------|---------------|
| NG patterns: ga/nga, gi/ngi, gu/ngu, ge/nge, go/ngo | 5 | 5.1 | NG_ga, NG_gi, NG_gu, NG_ge, NG_go | NG sound audio | Flower garden | Bunga Mekar mini-game | DISCOVERED → PRACTICED → MASTERED |
| ya/nya, yi/nyi, yu/nyu, ye/nyo, yo/nyo | 5 | 5.1 | NYA_ya, NYA_yi, NYA_yu, NYA_ye, NYA_yo | NY sound audio | Flower garden | Bunga Mekar mini-game | DISCOVERED → PRACTICED → MASTERED |
| ... | 5 | ... | ... | ... | ... | ... | ... |

### WORLD 6: TAMAN MAWAR

| Source Item | World | Mission | Content ID | Audio | Visual | Challenge | Mastery State |
|-------------|-------|---------|------------|-------|--------|-----------|---------------|
| Huruf mati | 6 | 6.1 | CONSONANT_mati_list | Each mati consonant audio | Rose garden after rain | Varied mini-games | DISCOVERED → PRACTICED → MASTERED |
| ... (source exact progression) | 6 | ... | ... | ... | ... | ... | ... |

### WORLD 7: GUNUNG / LEMBAH ILMU

| Source Item | World | Mission | Content ID | Audio | Visual | Challenge | Mastery State |
|-------------|-------|---------|------------|-------|--------|-----------|---------------|
| _NG patterns | 7 | 7.1 | NG_patterns_1, NG_patterns_2 | _NG sound audio | Mountain/valley | Read to unlock routes | DISCOVERED → PRACTICED → MASTERED |
| ... | 7 | ... | ... | ... | ... | ... | ... |

### WORLD 8: LEMBAH TIGA HURUF

| Source Item | World | Mission | Content ID | Audio | Visual | Challenge | Mastery State |
|-------------|-------|---------|------------|-------|--------|-----------|---------------|
| swa, kha, tra, pra | 8 | 8.1 | THREE_letter_swa, THREE_letter_kha, THREE_letter_tra, THREE_letter_tra | Three-letter audio | Three-huruf valley | Mastery challenge | DISCOVERED → PRACTICED → MASTERED |
| Diphthong material | 8 | 8.1 | DIPTHONG_1, DIPTHONG_2, etc. | Diphthong audio | Three-huruf valley | Mastery challenge | DISCOVERED → PRACTICED → MASTERED |
| ... | 8 | ... | ... | ... | ... | ... | ... |

### FINAL WORLD: GUA KELELAWAR

| Source Item | World | Mission | Content ID | Audio | Visual | Challenge | Mastery State |
|-------------|-------|---------|------------|-------|--------|-----------|---------------|
| Confrontation with Si Serakah | FINAL | FINAL_1 | CONFRONTATION_si_serakah | Si Serakah voice audio | Bat cave illustration | Final confrontation mini-game | DISCOVERED → PRACTICED → MASTERED |
| Royal pusaka recovery | FINAL | FINAL_2 | PUSAKA_recovery | Magical reveal audio | Palace illustration | Reading challenge | DISCOVERED → PRACTICED → MASTERED |
| Key unlock | FINAL | FINAL_3 | KEY_unlock | Key turn audio | Palace illustration | Puzzle | DISCOVERED → PRACTICED → MASTERED |
| ... | FINAL | ... | ... | ... | ... | ... | ... |

### CERTIFICATE

| Item | Description |
|------|-------------|
| Child nickname | From profile save data |
| Completion title | "Penutur Membaca Surga Raja" or similar |
| Stars | Count of mastered units |
| Worlds completed | 8 worlds + final |
| Date | Completion date |
| Albar/Wana/Laba artwork | Generated character illustrations |
| Royal seal | decorative element |
| Pena Suci | Magical artifact icon |
| Kitab | Open book icon |

## Implementation Guarantees
- [ ] No source educational content silently omitted
- [ ] No story material silently replaced
- [ ] All items traceable from source JSON
- [ ] Mastery states properly tracked
- [ ] Save system preserves all mastery data
- [ ] No hardcoded curriculum beyond JSON references
- [ ] All worlds use same engine architecture
- [ ] Content loading tests pass for every world