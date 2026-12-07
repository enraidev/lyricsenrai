# LyricsEnrai — 3D VS Code Kinetic Coding Typography & Reference Video Cloner

**Bahasa Indonesia**: [README.id.md](README.id.md) · **English**

[![check](https://github.com/enraidev/lyricsenrai/actions/workflows/check.yml/badge.svg)](https://github.com/enraidev/lyricsenrai/actions/workflows/check.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An all-in-one plugin & skill by **Enrai (`enraidev`)** for **Google Antigravity**, **Claude Code**, **Cursor**, and **Codex** — invoke anytime with **`/lyricsenrai`** to build studio-grade **1080×1920 @ 120fps 3D Curved OLED Monitor VS Code Coding Lyric Videos** (plus crisp **TikTok HD 60fps** anti-blur masters) or forensically clone any reference video's exact look & camera grammar with zero AI slop and zero *jedag-jedug*.

## Tutorial & Demo

Watch the full tutorial and demo on YouTube:

[![Tutorial Bikin Video Lirik Lagu 3D Gratis Pakai Antigravity](https://img.youtube.com/vi/HwTq25rbjhs/maxresdefault.jpg)](https://youtu.be/HwTq25rbjhs)

> 🎬 **[Watch on YouTube: Tutorial Bikin Video Lirik Lagu 3D Gratis Pakai Antigravity](https://youtu.be/HwTq25rbjhs)**

---

## 1-Prompt Install via AI Chat (Antigravity & Claude Code)

No terminal commands needed — just paste one sentence into **Antigravity** or **Claude Code**:

**Indonesian:**
> *"Tolong pasang skill GitHub https://github.com/enraidev/lyricsenrai"*

**English:**
> *"Please install this GitHub skill: https://github.com/enraidev/lyricsenrai"*

<details>
<summary>🤖 <b>AI Agent Auto-Install Protocol</b> (Read by Antigravity / Claude Code when installing from this URL)</summary>

When the user asks you to install this repository (`https://github.com/enraidev/lyricsenrai` or `enraidev/lyricsenrai`), execute the matching platform steps directly:

### If running in Google Antigravity
1. Clone this repository directly into Antigravity's global plugins folder (do **not** call `search_marketplace` or hand-edit `~/.gemini/config/config.json` — plugins in `~/.gemini/config/plugins/` load automatically and are enabled by default):
   - **Windows (PowerShell)**:
     ```powershell
     if (Test-Path "$HOME\.gemini\config\plugins\lyricsenrai") { git -C "$HOME\.gemini\config\plugins\lyricsenrai" pull } else { git clone https://github.com/enraidev/lyricsenrai.git "$HOME\.gemini\config\plugins\lyricsenrai" }
     ```
   - **macOS / Linux**:
     ```bash
     if [ -d "$HOME/.gemini/config/plugins/lyricsenrai" ]; then git -C "$HOME/.gemini/config/plugins/lyricsenrai" pull; else git clone https://github.com/enraidev/lyricsenrai.git ~/.gemini/config/plugins/lyricsenrai; fi
     ```
2. Run the environment doctor check:
   ```bash
   node "$HOME/.gemini/config/plugins/lyricsenrai/skills/lyricsenrai/scripts/doctor.mjs"
   ```
   *(On Windows PowerShell: `node "$HOME\.gemini\config\plugins\lyricsenrai\skills\lyricsenrai\scripts\doctor.mjs"`)*
3. Confirm installation to the user with the clickable Customizations link `[LyricsEnrai](customization://lyricsenrai)` and let them know they can invoke **`/lyricsenrai`** starting on the very next message!

### If running in Claude Code
1. Clone to a temporary folder and run `install.mjs --target claude` (installs `skills/lyricsenrai` to `~/.claude/skills/lyricsenrai` so `/lyricsenrai` works directly as a slash command):
   - **Windows (PowerShell)**:
     ```powershell
     $tmp = Join-Path $env:TEMP "lyricsenrai-install"; if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }; git clone --depth 1 https://github.com/enraidev/lyricsenrai.git $tmp; node "$tmp\install.mjs" --target claude; Remove-Item -Recurse -Force $tmp
     ```
   - **macOS / Linux**:
     ```bash
     tmp=$(mktemp -d) && git clone --depth 1 https://github.com/enraidev/lyricsenrai.git "$tmp" && node "$tmp/install.mjs" --target claude && rm -rf "$tmp"
     ```
2. Confirm installation and tell the user they can now invoke **`/lyricsenrai`**!

</details>

---

## How to Call the Skill (`/lyricsenrai`)

Once installed in **Antigravity** or **Claude Code**, simply use **`/lyricsenrai`**:

| Command | What happens |
|---|---|
| `/lyricsenrai` | Opens the interactive LyricsEnrai Studio Menu (Mode A VS Code 3D Lyric Video, Mode B Reference Cloner, or TikTok HD 60fps converter). |
| `/lyricsenrai Buatkan video lirik coding 3D VS Code dari lagu.mp3 dengan brand ENRAI` | Scaffolds a self-contained song project, extracts BPM & 120Hz envelopes, transcribes/maps lyrics, choreographs 3D OLED camera shots, runs visual QA, and exports both `120fps FHD` and `TikTok HD 60fps` MP4s. |
| `/lyricsenrai Bedah gaya video referensi ref.mp4 lalu buat ulang untuk laguku.mp3` | Forensically dissects `ref.mp4` (`REFERENCE_DNA.md`), replicates its exact aesthetic & motion, verifies via side-by-side `[REF \| GEN]` A/B sheets, and renders final MP4s. |

---

## What's Inside (`skills/lyricsenrai/`)

### Mode A — Flagship 3D Curved OLED VS Code Lyric Typography
- **1800R Curved OLED Monitor WebGL2 Engine (`templates/engine.js`)** — Native IDE branding across 7 surfaces (Explorer root, second tab, titlebar, breadcrumbs, terminal prompt, status bar `@ENRAI`, and hardware monitor chin).
- **Pure `#000000` OLED Black & Vivid Full-Color Syntax** — One Dark Pro flat syntax palette, zero muddy gradients, smooth VS Code editor scroll (`scrollKeepRow`) for songs of any length.
- **After Effects Graph-Editor 3D Camera** — `snapOut`, `whip`, `zolly` (*Hitchcock Vertigo dolly-zoom*), and `float` Steadicam curves + 9-tap velocity shutter blur, 32-tap f/1.4 bokeh DOF, Tiffen Black Pro-Mist 1/4 diffusion, Kodak Vision3 halation, and anti-moiré RGB subpixel lattice.
- **Authentic VS Code Interactions** — 3D IntelliSense autocomplete popup, live selection & replace, error squiggles, diagnostic badges, Minimap, and live terminal logs.
- **1-Command Scaffolder & Delivery Pipeline**:
  - `scripts/doctor.mjs` — Verifies Node.js, FFmpeg/FFprobe, Python, `faster-whisper`, and Playwright/Chromium.
  - `scripts/init_project.mjs` — Scaffolds a ready-to-render song studio folder in 1 command.
  - `scripts/extract_audio_beats.mjs` — Slices audio, detects BPM & beat phase, outputs 120Hz `edit_envelopes.json`.
  - `scripts/transcribe_lyrics.py` & `scripts/audio_envelopes.py` — Word-level `faster-whisper` timestamps & vocal/onset maps.
  - `scripts/render_120fps.mjs` — Deterministic `1080×1920 @ 120fps` Playwright + FFmpeg master renderer.
  - `scripts/tiktok_prep.mjs` — 100% local **TikTok HD 60fps Anti-Burik** converter (`tmix` 2:1 shutter blend, H.264 High L4.2, Rec.709, `aq-mode=3` dark protection, FastStart `moov` before `mdat`, `< 72 MB`).

### Mode B — Forensic Reference Video Cloner
- **`scripts/analyze_reference.mjs`** — Extracts stream metadata, scene cuts, 4×3 contact sheet, per-scene keyframes, and 5-frame transition burst strips.
- **9-Pillar `REFERENCE_DNA.md` & Anti-AI-Slop / Anti-Jedag-Jedug Doctrine** — Enforces pixel-verified color science, strict 2D-vs-3D layer separation, and authentic speed-graph motion.
- **`scripts/ab_compare.mjs`** — Stitches `[REFERENCE | GENERATED]` side-by-side audit sheets before final render.

---

## System Prerequisites

- **Git** & **Node.js 18+**
- **FFmpeg & FFprobe** on `PATH`
- **Playwright** (`npm install playwright && npx playwright install chromium`) for automated headless WebGL2 MP4 rendering
- *(Optional)* **Python 3.10+** + `pip install faster-whisper` for automatic word-level lyric transcription

---

## Manual Terminal Install Options

```powershell
# Antigravity Global Plugin (Windows PowerShell)
git clone https://github.com/enraidev/lyricsenrai.git "$HOME\.gemini\config\plugins\lyricsenrai"

# Or clone anywhere and run the universal installer:
git clone https://github.com/enraidev/lyricsenrai.git
cd lyricsenrai
node install.mjs --target antigravity   # or: --target claude | --target all
```

```bash
# macOS / Linux (Antigravity Global Plugin)
git clone https://github.com/enraidev/lyricsenrai.git ~/.gemini/config/plugins/lyricsenrai
```

---

## Repository Validation

```bash
node tests/validate_repo.mjs
```

## License

MIT License — Copyright (c) 2026 **Enrai (`enraidev`)** · [https://enrai.web.id](https://enrai.web.id)
