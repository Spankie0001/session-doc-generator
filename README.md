# session-doc-generator

**Live tool:** https://spankie0001.github.io/session-doc-generator

A prompt engineering tool for Suno AI that generates recording session 
documents — using real studios, engineers, and gear — to pattern-match 
against Suno's training data and produce dramatically more accurate, 
consistent, and genre-specific outputs than plain language prompting.

---

## What is Session Doc Prompting?

Session Doc Prompting is an advanced prompt engineering technique for 
Suno AI in which the style and lyrics fields are formatted as synthetic 
recording session documents rather than plain language genre descriptors 
or song lyrics.

Instead of writing "dark reggae with industrial textures," a Session Doc 
encodes the same intent as gear lists, studio names, engineer credits, 
signal routing maps, and disc/sample loadouts — mimicking the metadata 
format of a real analog recording session.

**How it works:** Suno's training data includes recorded music, production 
documentation, and text associated with specific studios, engineers, gear, 
and artists. When a prompt references real named entities — a specific 
mixing console, a real studio, a known engineer or producer — Suno 
pattern-matches against that training data and pulls the associated sonic 
characteristics rather than interpreting a generic description.

In my testing, the result is more precise and consistent genre targeting 
than plain language prompting achieves.

**Anecdotal evidence:** In one informal blind listen, an audio engineer 
identified the SSL 4000G console by ear from Suno output generated with 
this technique. That's a single data point, not a controlled test, but it 
suggests the gear references can influence output audibly.

---

## The Tool

The Session Doc Generator is a single self-contained HTML file that runs 
in any browser with no install, no account, and no internet required at 
runtime.

### Features

- **32 genres** with fully filtered databases per genre
- **1,200+ unique database entries** covering real recording history
- Studios, engineers, producers — all genre-matched to real recording history
- Full signal chain: console, tape machine, preamp, amplifier, keys/synth, 
  drum machine, reverb, delay, modulation, drive, compression, bass
- **Disc Map** — 5-disc sample loadout system including 
  `Disc_A: In-Context_Vocal_Samples` vocal retrieval mechanism
- **Disc E** — configurable turntable/scratch layer with 6 vocabulary styles:
  Wu-Tang/Hip-Hop DJ, Industrial/Techno Cut, Jazz/Bebop, 
  Reggae/Dub Selector, IDM/Glitch, Golden Era Hip-Hop
- Hook & harmonic character — scale, interval, call/response, tension
- Texture and edit bed multi-select
- Arrangement structure — 16 sections individually toggleable
- Genre, mood, and instrument exclusion tags
- Generates two outputs: **Style prompt** (under 1000 chars) and 
  **Lyrics field routing map** (under 3000 chars)
- Live character counts with warnings
- One-click copy for both fields
- **Actual Lyrics mode:** paste original lyrics and section/vocal tags verbatim, or switch back to the original instrumental routing-map mode
- **Editable prompt overrides:** use the gear builder or edit a complete Style prompt directly
- **Presets:** 21 built-in Krampus Session Docs (V1–V12, V14–V21 and V21.1), browser-local custom preset save/load/update/delete, plus JSON import/export for portable backups
- Dark studio aesthetic

### How to Use

1. Open the tool at https://spankie0001.github.io/session-doc-generator
2. Open **Lyrics & Presets** and choose **Instrumental — routing map** or **Song — actual lyrics**.
3. To start from a saved example, choose a built-in Krampus preset and click **Load preset**. The Style and Lyrics fields load as editable prompt snapshots; the V4 preset uses the compact 2,966-character Lyrics version.
4. To build a new session, clear the Style override with **Use builder style**, then select your genre and configure Session → Discs → Hook & Texture → Structure → Exclusions.
5. In actual lyrics mode, paste your original lyrics with section and vocal tags. Your text passes through unchanged; it is not replaced with 0%_lyrics blocks. In instrumental mode, leave the routing override blank to retain the legacy generated map.
6. Click **Generate Session Doc**, review character counts, then copy both fields to Suno.
7. Name the current prompt pair and click **Save to this browser** to save a personal preset. Loading a personal preset and saving it under the same name updates that copy; built-ins remain read-only. JSON export/import is available for backups and transfer. Local presets are specific to the browser/origin and are not automatically synced to GitHub.
8. *(Optional)* Run [AuralScript](https://github.com/Spankie0001/auralscript) on your generated audio for descriptive measurements, and iterate.

### v5.1 — Section Production

Load [V21](examples/krampus/session-doc-v21.md) for the clean intro, [V21.1](examples/krampus/session-doc-v21.1.md) for the heavy intro, or any song in Lyrics mode. Choose **Section Production**. Pick an existing bracketed cue to edit it or a lyric line to insert a direction immediately before it. The controls append instructions to the text field. Clear conflicting text before replacing a cue. Adjust chords, guitar attack, drums, duration, breakdown or drop and optional pause. Check the preview and character count, then apply.

Changes affect the current Lyrics draft. Style stays intact. Undo keeps up to 50 changes during the editing session. Save a new browser preset or open Generate & Export. Suno interprets these instructions, so verify actual timing and harmony in the render.

### v5.0 — Frankenstein Mode

Choose **Frankenstein Mode** in the sidebar to build a new band. The starting set combines V4 lead, V14 vocal texture, V15 rhythm and lead guitars, V19 bass and V20 drums. For an exact copy of the hand-written V20 prompts, load [V20](examples/krampus/session-doc-v20.md) from Lyrics & Presets.

- Pick each source independently. Edit the extracted text directly, especially for custom docs whose instrument tags may combine multiple parts. Blank directions are omitted.
- Select the current editor or a preset for Lyrics or routing. The mixer preserves these fields verbatim, including any instrument cues. Review them before generation.
- **Save mix as new preset** stores a browser-local recipe. Reopen it inside the mixer to restore selections. **Open as new draft** sends a copy to Generate & Export and AuralScript. JSON export stores the finished prompt pair only.
- The mixer assembles text instructions. It does not combine audio or guarantee a particular vocal sound.

### v4.0 — Lyrics & Presets

The built-in examples are stored directly in the HTML so they can be loaded without a network request. They use the prompt snapshots in [examples/krampus](examples/krampus/README.md). Lyrics mode changes Disc A to an original vocal performance and uses original instrumental layer descriptions for B–D when generating Style from builder settings. Existing instrumental routing mode remains unchanged. A preset stores the full Style/Lyrics pair and mode, not every historical builder dropdown selection.

Character counters warn about the 1,000/3,000-character targets; longer entries are not silently truncated. JSON import validates the preset format before changing the editors. Browser storage failures are reported, and JSON provides a portable fallback.

Regression check (Node.js, no dependencies): `node tests/session-doc.test.cjs`. The test harness simulates DOM and browser storage, checks all 32 legacy genre defaults, compares preset text with the committed prompt snapshots, and tests lyric preservation, custom presets, and imports. For a byte-for-byte legacy comparison, provide a pre-v4 HTML file as the optional first argument. This harness does not replace a real-browser rendering test.

---

## Session Doc Format

A Session Doc typically contains:

```
[SESSION: studio_name_year]
[Engineer: name — producer: name]
[Gear: console, tape_machine, preamp, amp, drum_machine, keys,
reverb, delay, mod, drive, comp, bass]
[Disc_A: In-Context_Vocal_Samples]
[Disc_B: genre_sample_source — characteristics]
[Disc_C: genre_sample_source — characteristics]
[Disc_D: genre_sample_source — characteristics]
[Disc_E: scratch_vocabulary — techniques]
[Hook: scale, interval, call, response, tension]
[Bass: instrument_and_character]
[Texture: layered_sonic_descriptors]
[Edit_Bed: production_fx_continuous]
-exclusion -exclusion -exclusion
```

In instrumental mode the lyrics field runs parallel — a pure routing map with 0% actual lyrics, encoding arrangement and mix cues. In actual lyrics mode, the original lyrics and their section tags are preserved instead.

---

## Key Principles

- Name real studios, real engineers, real gear — specificity is the mechanism
- Append `-inspired` to artist/album references to avoid Suno's copyright filter
- `Disc_A: In-Context_Vocal_Samples` is the single most powerful tag — 
  it instructs Suno to pull vocal character from its training memory 
  without requiring lyrics
- Exclusion tags are load-bearing — use them aggressively to block genre drift
- Style prompt hard limit: 1000 characters
- Lyrics field limit: approximately 3000 characters
- Suno coherence typically holds for 2–2.5 minutes — front-load important sections

---

## Origin & Credit

The Session Doc Prompting technique was pioneered by **DJ Dogman**, a 
creator on the Suno platform, who demonstrated that encoding style prompts 
as DJ routing sheets and session metadata produced dramatically more 
accurate results than conventional prompting. The `Disc_A: In-Context_Vocal_Samples` 
tag in particular is his key contribution — it functions as a training 
memory retrieval instruction rather than a content descriptor.

This tool was developed by **Spankie0001** to systematize and extend the 
technique with a genre-filtered database of real recording history, making 
Session Doc Prompting accessible without requiring deep knowledge of studio 
gear and production history.

As of April 2026, I'm not aware of any other public tool built around 
Session Doc Prompting methodology.

---

## Roadmap

- [x] Preset save/load — named editable prompt snapshots, built-in examples, browser-local storage, and JSON exchange
- [x] Actual lyrics mode — preserve original lyrics and section tags in the Lyrics field
- [ ] Multi-genre blending — hybrid filtered lists for fusion tracks
- [ ] AuralScript integration — paste acoustic analysis numbers, auto-select matching gear
- [ ] Export to .txt
- [ ] Polka / Weird Al mode
- [ ] Morrey/Smith Cure mode — 1987 UK post-punk shimmer pop

---

## Worked Examples and Listening Notes

- [Krampus — A Thousand Years of Bad Advice](examples/krampus/README.md) (2026-12-24): twelve original lyric-bearing rock and metal Session Docs, including a comparison of hypothetical 1970s production and historically documented Regent Sound / Island Studios album-session details. Includes paste-ready Suno prompts, character counts, citations, and a listening-test plan. The creator reported positive subjective results for V1 and V4; controlled measurements are pending.

---

## Related Project

**AuralScript** — a Python tool that converts audio files into 
LLM-readable text schemas for AI music analysis. Use it to measure 
how close Suno's output landed against your reference track, then 
adjust your Session Doc to close the gap.

https://github.com/Spankie0001/auralscript

---

## License

MIT License — Copyright (c) 2026 Spankie0001

Permission is hereby granted, free of charge, to any person obtaining 
a copy of this software to use, copy, modify, merge, publish, distribute, 
sublicense, and/or sell copies of the Software, subject to the following 
conditions: The above copyright notice and this permission notice shall 
be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
