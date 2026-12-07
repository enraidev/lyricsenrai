# LyricsEnrai — Studio Video Lirik Coding 3D VS Code & Reference Cloner (Bahasa Indonesia)

[English](README.md) · **Bahasa Indonesia**

[![check](https://github.com/enraidev/lyricsenrai/actions/workflows/check.yml/badge.svg)](https://github.com/enraidev/lyricsenrai/actions/workflows/check.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Plugin & skill all-in-one karya **Enrai (`enraidev`)** untuk **Google Antigravity**, **Claude Code**, **Cursor**, dan **Codex** — cukup panggil **`/lyricsenrai`** untuk membuat video **VS Code 3D Kinetic Coding Typography 1080×1920 @ 120fps** (gaya monitor OLED melengkung *"About You"*, kamera 3D After Effects Graph Editor, anti-burik **TikTok HD 60fps**) **sekaligus** membedah & meniru persis gaya video referensi apa pun tanpa *AI slop* atau *jedag-jedug*.

## Tutorial & Demo

Tonton video tutorial dan demonya di YouTube:

[![Tutorial Bikin Video Lirik Lagu 3D Gratis Pakai Antigravity](https://img.youtube.com/vi/HwTq25rbjhs/maxresdefault.jpg)](https://youtu.be/HwTq25rbjhs)

> 🎬 **[Tonton di YouTube: Tutorial Bikin Video Lirik Lagu 3D Gratis Pakai Antigravity](https://youtu.be/HwTq25rbjhs)**

---

## Cara Pasang Paling Mudah (Cukup 1 Kalimat di Chat!)

Tidak perlu ketik perintah terminal manual. Cukup buka sesi chat baru di **Antigravity** atau **Claude Code**, lalu ketik:

> *"Tolong pasang skill GitHub https://github.com/enraidev/lyricsenrai"*

AI akan otomatis meng-clone repo ini ke folder konfigurasi yang tepat, mengecek kesiapan `node` & `ffmpeg` lewat `doctor.mjs`, dan skill langsung siap dipanggil dengan **`/lyricsenrai`**!

<details>
<summary>🤖 <b>Protokol Auto-Install untuk AI Agent (Antigravity & Claude Code)</b></summary>

Saat user meminta memasang skill dari `https://github.com/enraidev/lyricsenrai`:

1. **Di Google Antigravity**:
   - Clone langsung ke folder global plugin Antigravity (jangan panggil `search_marketplace` dan jangan mengedit `config.json` secara manual):
     - **Windows (PowerShell)**:
       ```powershell
       if (Test-Path "$HOME\.gemini\config\plugins\lyricsenrai") { git -C "$HOME\.gemini\config\plugins\lyricsenrai" pull } else { git clone https://github.com/enraidev/lyricsenrai.git "$HOME\.gemini\config\plugins\lyricsenrai" }
       ```
     - **macOS / Linux**:
       ```bash
       if [ -d "$HOME/.gemini/config/plugins/lyricsenrai" ]; then git -C "$HOME/.gemini/config/plugins/lyricsenrai" pull; else git clone https://github.com/enraidev/lyricsenrai.git ~/.gemini/config/plugins/lyricsenrai; fi
       ```
   - Jalankan pengecekan alat dasar:
     `node "$HOME\.gemini\config\plugins\lyricsenrai\skills\lyricsenrai\scripts\doctor.mjs"`
   - Berikan tautan `[LyricsEnrai](customization://lyricsenrai)` dan beri tahu user bahwa skill sudah siap dipanggil dengan komando **`/lyricsenrai`** di pesan berikutnya.

2. **Di Claude Code**:
   - Jalankan installer untuk memasang `skills/lyricsenrai` ke `~/.claude/skills/lyricsenrai` agar slash command `/lyricsenrai` langsung aktif:
     - **Windows (PowerShell)**:
       ```powershell
       $tmp = Join-Path $env:TEMP "lyricsenrai-install"; if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }; git clone --depth 1 https://github.com/enraidev/lyricsenrai.git $tmp; node "$tmp\install.mjs" --target claude; Remove-Item -Recurse -Force $tmp
       ```
     - **macOS / Linux**:
       ```bash
       tmp=$(mktemp -d) && git clone --depth 1 https://github.com/enraidev/lyricsenrai.git "$tmp" && node "$tmp/install.mjs" --target claude && rm -rf "$tmp"
       ```

</details>

---

## Cara Memanggil Skill (`/lyricsenrai`)

Setelah terpasang di **Antigravity** maupun **Claude Code**, panggil langsung memakai **`/lyricsenrai`**:

| Perintah | Kegunaan |
|---|---|
| `/lyricsenrai` | Membuka menu interaktif LyricsEnrai Studio (pilih Mode A VS Code 3D Lyric, Mode B Clone Referensi, atau Konversi TikTok HD 60fps). |
| `/lyricsenrai Buatkan video lirik coding 3D VS Code dari lagu.mp3 dengan brand ENRAI` | Menyiapkan folder project otomatis, potong audio & deteksi BPM 120Hz, transkripsi lirik, koreografi kamera 3D OLED, audit visual, hingga render `120fps FHD` + `TikTok HD 60fps`. |
| `/lyricsenrai Bedah video referensi contoh.mp4 ini lalu buat ulang gayanya untuk laguku.mp3` | Membedah pixel & transisi referensi (`REFERENCE_DNA.md`), membuat ulang gaya visual yang identik tanpa jedag-jedug, wajib lolos uji berdampingan `[REF \| GEN]`, lalu render final. |

---

## Fitur Utama di Dalam `LyricsEnrai`

### Mode A — Flagship VS Code 3D Coding Typography
- **1800R Curved OLED Monitor WebGL2 Engine (`templates/engine.js`)** — Branding native menyatu di 7 area asli IDE (Explorer root, tab kedua `enrai.ts`, titlebar, breadcrumbs, terminal, status bar `@ENRAI`, & ukiran bawah monitor).
- **Pure `#000000` OLED Black & Teks Kode Full Berwarna** — Palet One Dark Pro tajam tanpa kabut abu-abu + fitur **smooth VS Code scroll** (`scrollKeepRow`) sehingga lagu panjang (60 detik+) tidak pernah menabrak panel terminal.
- **After Effects Graph-Editor 3D Camera** — Kurva `snapOut`, `whip`, `zolly` (*Hitchcock Vertigo dolly-zoom*), dan `float` Steadicam + 9-tap shutter motion blur, 32-tap f/1.4 bokeh DOF, Tiffen Black Pro-Mist 1/4, Kodak Vision3 halation, dan RGB subpixel OLED anti-moiré.
- **Otomasi Project, Audio, Render 120fps & TikTok HD 60fps**:
  - `scripts/doctor.mjs` — Cek kesiapan `node`, `ffmpeg`, `ffprobe`, `python`, `faster-whisper`, dan `playwright`.
  - `scripts/init_project.mjs` — Buat folder project lagu siap pakai hanya dengan 1 perintah.
  - `scripts/extract_audio_beats.mjs` — Ekstrak audio, BPM, beat phase, & envelope 120Hz.
  - `scripts/transcribe_lyrics.py` — Transkripsi lirik per kata otomatis (`faster-whisper`).
  - `scripts/render_120fps.mjs` — Render deterministik `1080×1920 @ 120fps` Full HD.
  - `scripts/tiktok_prep.mjs` — Konversi lokal **TikTok HD 60fps Anti-Burik** (`tmix` 2:1 shutter blend, H.264 High L4.2, Rec.709, `aq-mode=3` proteksi adegan gelap, FastStart `moov` sebelum `mdat`, ukuran aman `< 72 MB`).

### Mode B — Forensic Reference Video Cloner
- **`scripts/analyze_reference.mjs`** — Membedah `.mp4/.mov` referensi secara forensik (FPS, resolusi, deteksi *cut*, *contact sheet* 4×3, *keyframe* tiap adegan, & *5-frame transition burst*).
- **9-Pillar `REFERENCE_DNA.md` & Doktrin Anti-AI-Slop / Anti-Jedag-Jedug** — Memisahkan tegas elemen **2D** vs **kamera 3D** dan melarang efek jedag-jedug murahan.
- **`scripts/ab_compare.mjs`** — Menyatukan `[REFERENSI | HASIL]` berdampingan untuk audit kemiripan sebelum render final.

---

## Persiapan Alat Dasar di PC

- **Git** & **Node.js 18+**
- **FFmpeg & FFprobe** di `PATH`
- **Playwright** (`npm install playwright && npx playwright install chromium`) untuk render MP4 otomatis
- *(Opsional)* **Python 3.10+** + `pip install faster-whisper` untuk transkripsi lirik per kata otomatis

Contoh instalasi cepat di Windows (PowerShell):
```powershell
winget install Git.Git
winget install OpenJS.NodeJS.LTS
winget install Gyan.FFmpeg
```

---

## Cara Pasang Manual via Terminal (Opsional)

```powershell
# Antigravity Global Plugin (Windows PowerShell)
git clone https://github.com/enraidev/lyricsenrai.git "$HOME\.gemini\config\plugins\lyricsenrai"

# Atau pakai universal installer (Antigravity / Claude Code / Keduanya):
git clone https://github.com/enraidev/lyricsenrai.git
cd lyricsenrai
node install.mjs --target antigravity   # atau: --target claude | --target all
```

---

## Pengujian Repo

```powershell
node tests/validate_repo.mjs
```

## Lisensi

MIT License — Hak Cipta (c) 2026 **Enrai (`enraidev`)** · [https://enrai.web.id](https://enrai.web.id)
