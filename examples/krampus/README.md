# Krampus: Session Doc heavy-metal experiment

**Date:** 2026-12-24  
**Song:** A Thousand Years of Bad Advice (original Krampus monologue)  
**Objective:** Test a narrative/lyric-bearing Session Doc against the existing four-function prompting workflow and compare two distinct analog metal production configurations.

## Prompt snapshots

- [V1 — Analog groove metal](session-doc-v1.md): 856/1000 Style characters; 2708/3000 Lyrics characters.
- [V2 — Arena metal](session-doc-v2.md): 861/1000 Style characters; 2728/3000 Lyrics characters.

Both contain complete paste-ready fields and identical performed words and section cues. Only the session and routing headers differ in the Lyrics field. These are hypothetical production references, not claims about any actual recording session or requests to retrieve existing vocal samples, riffs, melodies or recordings.

## What worked (creator feedback)

- The earlier dual-vocal arrangement had role confusion in Suno. Moving to a single Krampus voice was the preferred approach; it should be retained until a reliable dialogue method is established.
- Explicit male-vocal and spoken-word tags, Russian English accent, a gritty chest voice, and removal of the bartender's independent voice make the narrative instruction less ambiguous.
- The first Session Doc was received with the creator's report: “That works amazingly well…” This is positive subjective feedback on V1, not a controlled listening test or evidence about any individual gear tag.
- Combining the generator's session metadata with actual lyrics, instead of its default 0%_lyrics routing map, was useful for this narrative song.
- Both Style fields fit the 1,000-character target; both Lyrics fields fit the generator's 3,000-character target. No performed lyrics were changed for V2.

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

V1 had positive subjective feedback; V2 has been prepared for testing. No rendered audio, measured runtime, model version, settings, waveform comparison, or controlled listener results were supplied. Exact gear emulation, improved accent retention, and causal attribution to the metadata remain unverified. Several metadata choices change together, so this comparison does not isolate one variable.

## Next test

1. Use the same Suno model, generation settings, title and performed lyrics for each version; retain the outputs and record any seed if exposed.
2. Generate multiple takes of each and the earlier four-function prompt. Listen for vocal role consistency, accent stability, lyric adherence, guitar weight, bass articulation, drum impact, arrangement transitions and actual runtime (under four minutes).
3. Compare loudness-matched versions without knowing which prompt generated them where practical. Record misses as well as successes.
4. Use AuralScript on the creator-authorized generated audio for descriptive measurements if desired. Do not infer console identity from measurements alone.
5. A future generator feature could add a vocal/lyrics mode: literal lyrics with preserved section tags and a single-vocalist routing template, plus character-limit checks. Keep the current instrumental routing mode intact.
