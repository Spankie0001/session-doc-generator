# Krampus: Session Doc heavy-metal experiment

**Date:** 2026-12-24  
**Song:** A Thousand Years of Bad Advice (original Krampus monologue)  
**Objective:** Test a narrative/lyric-bearing Session Doc against the existing four-function prompting workflow and compare twelve rock and metal production configurations, including a historically informed 1970 session.

## Who Taught the Teachers? — December 25, 2026 checkpoint

[Open the generator](https://spankie0001.github.io/session-doc-generator/) · v5.1 verified on GitHub Pages. The earlier working title was *A Thousand Years of Bad Advice*. Keep one male Krampus for speech and singing, the guitar as bartender, the clean-language punchline and the dry cognac ending. Target a finished take strictly under 4:00.

### Listening decisions

- **V4 and V14** are the creator’s favorite vocal takes. Keep the dry sarcasm, worn tenor and rougher edge under pressure. These are listening preferences, not measured voice identities.
- **V15** delivered the desired guitar character. Leave space between the rhythm chops for the lead to answer the singer.
- **V16** had excellent instrumentation but an ordinary vocal. Test stronger vocal contrast before changing the arrangement.
- **V20** combines V4/V14 vocal directions, V15 guitars, V19 fingerstyle bass and hybrid drums. Load the preset for the exact text. Frankenstein Mode starts from the source parts for editing.
- **V21** opened with more blues and psychedelic color than intended. The heavier sections worked. **V21.1** replaced the opening with immediate distortion, two stabs, a beat of silence and a full-band drop. The creator particularly liked the guitar. Keep the contrasting clean passage in verse two.

### Reproduce or vary the experiment

1. In Lyrics & Presets, load V21.1. Keep the Style field unchanged for the first comparison. The 112 BPM pulse stays steady during the double-time feel. The 3:30 target is a prompt, not a guaranteed runtime.
2. In Section Production, edit a bracketed cue or select a lyric line to insert one before it. Try a two-bar double-time burst before the first chorus, a one-beat stop, then the impact. Keep the spoken breakdown sparse. Replace conflicting directions instead of stacking them. Review the 3,000-character target and save a new version.
3. In Frankenstein Mode, choose lead vocal, optional texture for that singer, rhythm guitar, lead guitar, bass and drums. Review shared-track text and the original section tags. Saved recipes live in that browser. Export JSON for portable Style and Lyrics snapshots.
4. Compare the rendered MP3 or AuralScript TXT against the correct source preset. Record runtime, tempo, vocal intelligibility, guitar impact and whether the stop actually lands. Browser estimates can differ from the full extractor. No prompt or tool guarantees exact notes or timing.

### Measurements and next take

| Take | Target / measured BPM | Runtime | LUFS | Loudness range |
|---|---|---|---|---|
| V4 | 108 / 108.2 | 4:13.6 | −15.4 | 6.5 LU |
| V8 | 126 / 130.8 | 3:55.6 | −15.4 | 4.6 LU |

Use decoded duration for the cutoff. V4 ran 13.6 seconds long. V8 had 4.4 seconds left. At 126 BPM with the same beat count, V8 would take roughly 244.6 seconds. Recheck the render after tempo changes.

**V22 proposal, untested.** Blend V4 lead with V14 texture, V21.1 rhythm and drums, V15 guitar replies and V19 bass. Start from V21.1 Lyrics. Compare with the exact V21.1 baseline before changing additional cues.

### Preset index

21 built-ins. V13 was discussed but has no committed snapshot. Preserve the numbering.

- [Krampus — V1 · Analog groove metal](session-doc-v1.md)
- [Krampus — V2 · Arena metal](session-doc-v2.md)
- [Krampus — V3 · 1970s proto-metal](session-doc-v3.md)
- [Krampus — V4 · Historical 1970 analog](session-doc-v4.md)
- [Krampus — V5 · Progressive folk rock](session-doc-v5.md)
- [Krampus — V6 · Workshop blues rock](session-doc-v6.md)
- [Krampus — V7 · Theatrical horror rock](session-doc-v7.md)
- [Krampus — V8 · Montreux hard rock](session-doc-v8.md)
- [Krampus — V9 · Britannia Row progressive rock](session-doc-v9.md)
- [Krampus — V10 · Satirical jazz rock](session-doc-v10.md)
- [Krampus — V11 · Headley Grange hard rock](session-doc-v11.md)
- [Krampus — V12 · Theatrical art rock](session-doc-v12.md)
- [Krampus V14 · Last Orders at Jackson’s](session-doc-v14.md)
- [Krampus V15 · Nassau hard rock](session-doc-v15.md)
- [Krampus V16 · Ridge Farm 1980](session-doc-v16.md)
- [Krampus V17 · Tittenhurst Park 1980](session-doc-v17.md)
- [Krampus V18 · Criteria Miami 1980](session-doc-v18.md)
- [Krampus V19 · Kingsway London 1980](session-doc-v19.md)
- [Krampus V20 · Frankenstein Session](session-doc-v20.md)
- [Krampus V21 · 1991 groove metal](session-doc-v21.md)
- [Krampus V21.1 · Immediate Impact](session-doc-v21.1.md)

### Verification

Run `node tests/session-doc.test.cjs` from the repository root. On December 25 all 21 snapshots and 32 instrumental defaults passed. Chromium checks covered saved mix recall, AuralScript handoff, cue insertion/removal, undo, reloading saved edits and 390-pixel layout. The v5.1 application commit is `f0e4d3f17f48ee3be80332b4ff8862dd4bb5582e`.

## Earlier session notes and research

- [V12 — Theatrical art rock](session-doc-v12.md) features guitar orchestration and music hall piano. Listening results pending.

- [V11 — Headley Grange hard rock](session-doc-v11.md) uses drum replies and a folk bridge. Listening results pending.

- [V10 — Satirical jazz rock](session-doc-v10.md) adds marimba and trombone replies. Listening results pending.

- [V9 — Britannia Row progressive rock](session-doc-v9.md) turns chains into a filtered synth pulse. Listening results pending.

- [V8 — Montreux hard rock](session-doc-v8.md) features Hammond and guitar replies. Listening results pending.

- [V7 — Theatrical horror rock](session-doc-v7.md) pairs the same words with piano, clarinet, strings and twin guitars. Listening results pending.

- [V6 — Workshop blues rock](session-doc-v6.md) keeps V5’s words and gives the bartender’s replies to the lead guitar. Listening results pending.

- [V5 — Progressive folk rock](session-doc-v5.md) uses the same performed words as V4, with flute replies and a new title. Listening results pending.

- [V1 — Analog groove metal](session-doc-v1.md): 856/1000 Style characters; 2708/3000 Lyrics characters.
- [V2 — Arena metal](session-doc-v2.md): 861/1000 Style characters; 2728/3000 Lyrics characters.

- [V3 — 1970s proto-metal (hypothetical)](session-doc-v3.md): 856/1000 Style characters; 2833/3000 Lyrics characters.
- [V4 — Historically informed 1970 analog session](session-doc-v4.md): 852/1000 Style characters; 3066 original Lyrics characters. A compact 2966/3000-character variant preserves all performed words and shortens only instrumental cues.

V1 and V2 have identical performed words and section cues; only the session and routing headers differ in the Lyrics field. V3 and V4 remove the specified accent and replace the explicit profanity with “effing”; all performed words in V3 and V4 are identical. The V1–V3 sessions are hypothetical. V4 uses documented album-session facts as production references for a new composition, not as a claim of actual participation, a track-specific engineering log, or a request to retrieve existing samples or recordings.

## What worked (creator feedback)

- The earlier dual-vocal arrangement had role confusion in Suno. Moving to a single Krampus voice was the preferred approach; it should be retained until a reliable dialogue method is established.
- Explicit male-vocal and spoken-word tags, Russian English accent, a gritty chest voice, and removal of the bartender's independent voice make the narrative instruction less ambiguous.
- The first Session Doc was received with the creator's report: “That works amazingly well…” This is positive subjective feedback on V1, not a controlled listening test or evidence about any individual gear tag.
- Combining the generator's session metadata with actual lyrics, instead of its default 0%_lyrics routing map, was useful for this narrative song.
- Both Style fields fit the 1,000-character target; both Lyrics fields fit the generator's 3,000-character target. No performed lyrics were changed for V2.

- V3/V4 remove the Russian/British accent instructions altogether, retain one male vocalist, and change the bridge line to “I see the effing problem” because the creator reported Suno flagging the explicit language. It has not been verified that the softened wording is accepted by every moderation configuration.
- Following the V4 test, the creator reported that it “feels like a lost black sabath song, while still being totally new.” This is a subjective positive reaction, not proof of exact gear recreation or independent verification of the generated recording. No separate V3 listening result was supplied.
- V4 exceeds the app's 3000-character Lyrics target by 66 characters; the saved file preserves the original test prompt and includes a compact 2966-character variant.

## 1970 recording session research

**Historical research scope:** Black Sabbath's *Paranoid* album (1970), which includes *War Pigs*. Public album credits and recollections from the production team are available; a complete track-specific session sheet was not located. No existing recording, lyrics, riffs, or samples were used in producing the Krampus prompt.

| Detail | Documented album-session information |
|---|---|
| Tracking | Regent Sound Studios, London |
| Additional recording/mixing | Island Studios, Basing Street, London |
| Producer | Rodger Bain |
| Engineers | Tom Allom and Brian Humphries (some printed credits say Tony Allom) |
| Regent console | Custom-built analog desk, modified to add midrange adjustment |
| Regent tape | Two Studer one-inch four-track machines |
| EQ | Pultec unit reported by Allom; exact model unconfirmed |
| Microphone inventory | Neumann U67s and M49 recalled, along with older AKG and pencil condenser microphones; exact assignments are not known |
| Drum capture | Stereo recording using pencil condenser mics, per Allom |
| Bass capture | Split between direct input and a microphone on the speaker cabinet, per Bain |
| Island facilities | Dick Swettenham-designed/modified console; Tannoy monitors in Lockwood cabinets |
| Tape transfer | Mix's first-person account describes the four-track basics being moved to 16-track for additional recording and mixing |
| Production approach | Relatively limited processing, careful microphone placement, raw live-band energy and selective overdubbing |
| Period guitar rig | Iommi has described using Laney amplifiers and a Rangemaster booster. These are period equipment references, not track-specific confirmation of the precise models or settings for *War Pigs*. |

Sources:

- [Geezer Butler's official discography — album personnel and studio credits](https://www.geezerbutler.com/discog_sabbath/)
- [Tony Iommi's official Paranoid album page](https://www.iommi.com/album/paranoid/)
- [Mix — Classic Tracks: Black Sabbath's “Paranoid”](https://www.mixonline.com/recording/classic-tracks-black-sabbath-paranoid): firsthand recollections from the engineers, producer, and musicians, used for tape, console, microphone, bass, and drum information.
- [Guitar World — Tony Iommi and James Hetfield's 1992 interview](https://www.guitarworld.com/features/tony-iommi-and-james-hetfield-1992-interview): discussion of Iommi's Laney and Rangemaster equipment.

The V4 prompt's tempo, vocal direction, original lyrics, guitar and drum descriptors, routing labels, and ending are creative decisions for Krampus, not asserted historical facts about the source recording. The exact track-specific equipment, mic positions, settings, and individual takes remain unknown.

## A/B configuration

| Parameter | V1 | V2 |
|---|---|---|
| Console | Neve 8028 | SSL 4000G |
| Tape | Studer A800 | Studer A800 |
| Amp | Marshall JCM800 | Mesa Boogie high gain + Marshall 4x12 |
| Bass | Spector active | Music Man StingRay |
| Drum kit | Pearl Export | Tama acoustic |
| Room/reverb | AMS RMX16 | Lexicon 480L |
| Intent | Raw, analog groove metal | Polished, arena-sized metal |

Additional 1970s variants:

| Parameter | V3 (period-style hypothetical) | V4 (historical reference) |
|---|---|---|
| Console | Neve 8014 | Regent custom desk; Swettenham desk reference |
| Tape | Ampex 440 | Studer one-inch four-track |
| Guitar | Marshall JMP / Gibson SG | Laney / Rangemaster period reference |
| Bass | Rickenbacker 4001 | Direct plus miked cabinet |
| Drums | Ludwig Classic Maple | Stereo live-drum capture |
| Vocal | Natural English, single gritty tenor | Same |
| Intent | Generic 1970s proto-metal | Historically informed analog production |

V1 and V4 received positive subjective feedback; V2 and V3 have no separate confirmed listening results. No rendered audio, measured runtime, model version, settings, waveform comparison, or controlled listener results were supplied. Exact gear emulation, improved accent retention, and causal attribution to the metadata remain unverified. Several metadata choices change together, so this comparison does not isolate one variable.

## Next test

1. Use the same Suno model, generation settings, title and performed lyrics within each comparison pair (V1/V2 or V3/V4); retain the outputs and record any seed if exposed. For a broader four-way comparison, normalize the accent and softened profanity first.
2. Generate multiple takes of each and the earlier four-function prompt. Listen for vocal role consistency, accent stability (V1/V2 only), lyric adherence, guitar weight, bass articulation, drum impact, arrangement transitions and actual runtime (under four minutes).
3. Compare loudness-matched versions without knowing which prompt generated them where practical. Record misses as well as successes.
4. Use AuralScript on the creator-authorized generated audio for descriptive measurements if desired. Do not infer console identity from measurements alone.
5. A future generator feature could add a vocal/lyrics mode: literal lyrics with preserved section tags and a single-vocalist routing template, plus character-limit checks. Keep the current instrumental routing mode intact.
