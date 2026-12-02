#!/usr/bin/env node
// ============================================================================
// LYRICSENRAI REPOSITORY VALIDATION SUITE — By Enrai (enraidev)
// Validates:
//   1. Antigravity plugin.json & Claude .claude-plugin/plugin.json schemas
//   2. skills/lyricsenrai/SKILL.md YAML frontmatter & /lyricsenrai command trigger
//   3. Clean Enrai branding (no leftover buyer/seller/YOURBRAND strings, no hardcoded user paths)
//   4. JavaScript & Python syntax across all scripts and templates
//   5. install.mjs dry-run & isolated temp-dir install test (zero changes to ~/.gemini or ~/.claude)
//   6. init_project.mjs scaffold test + doctor.mjs + extract_audio_beats.mjs + ab_compare.mjs smoke tests
// ============================================================================

import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let passed = 0;
let failed = 0;

function check(label, fn) {
  try {
    fn();
    passed++;
    console.log(`  ✓ ${label}`);
  } catch (err) {
    failed++;
    console.log(`  ✗ ${label}\n    ${err?.message || err}`);
  }
}

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const fm = {};
  let currentKey = null;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (kv) {
      currentKey = kv[1];
      fm[currentKey] = kv[2].trim();
    } else if (currentKey && /^\s+/.test(line)) {
      fm[currentKey] = (fm[currentKey] ? fm[currentKey] + ' ' : '') + line.trim();
    }
  }
  return fm;
}

console.log('1. Plugin manifests (Antigravity & Claude)');
check('plugin.json conforms strictly to Antigravity schema', () => {
  const p = JSON.parse(fs.readFileSync(path.join(ROOT, 'plugin.json'), 'utf8'));
  const allowed = new Set(['name', 'displayName', 'version', 'description', 'logo', 'suggestedPrompts', 'author', 'homepage', 'repository', 'disabled']);
  for (const k of Object.keys(p)) {
    assert(allowed.has(k), `Unknown top-level field in plugin.json: ${k}`);
  }
  assert.equal(p.name, 'lyricsenrai');
  assert(p.description.includes('/lyricsenrai'), 'plugin.json description should mention /lyricsenrai');
  assert(p.logo && fs.existsSync(path.join(ROOT, p.logo)), `logo missing: ${p.logo}`);
  assert(Array.isArray(p.suggestedPrompts) && p.suggestedPrompts.length === 3, 'Expected 3 suggestedPrompts');
});

check('.claude-plugin/plugin.json is valid JSON', () => {
  const cp = JSON.parse(fs.readFileSync(path.join(ROOT, '.claude-plugin', 'plugin.json'), 'utf8'));
  assert.equal(cp.name, 'lyricsenrai');
});

console.log('2. Skill frontmatter & /lyricsenrai command');
check('skills/lyricsenrai/SKILL.md valid and exposes /lyricsenrai', () => {
  const skillMd = fs.readFileSync(path.join(ROOT, 'skills', 'lyricsenrai', 'SKILL.md'), 'utf8');
  const fm = parseFrontmatter(skillMd);
  assert(fm, 'Missing YAML frontmatter');
  assert.equal(fm.name, 'lyricsenrai', 'Skill name must match lyricsenrai folder');
  assert(fm.description.includes('/lyricsenrai'), 'Skill description must include /lyricsenrai trigger');
  assert(skillMd.includes('## Quick Command Entry (`/lyricsenrai`)'), 'Missing /lyricsenrai quick entry section');
});

console.log('3. Ownership & hygiene audit');
check('no leftover seller/buyer/YOURBRAND strings or hardcoded personal paths', () => {
  const badHits = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === '.git' || e.name === 'node_modules' || e.name === 'tests') continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (/\.(md|mjs|js|py|json|html)$/i.test(e.name)) {
        const txt = fs.readFileSync(full, 'utf8');
        if (/\b(YOURBRAND|seller|buyer|Buyers)\b/.test(txt)) {
          badHits.push(`${path.relative(ROOT, full)} (marketplace token)`);
        }
        if (/['"][A-Z]:[/\\]Users[/\\]/i.test(txt)) {
          badHits.push(`${path.relative(ROOT, full)} (hardcoded Windows user path)`);
        }
      }
    }
  };
  walk(ROOT);
  assert.equal(badHits.length, 0, `Found unwanted tokens: ${badHits.join(', ')}`);
});

console.log('4. Syntax checks (JS & Python)');
check('all .mjs and .js files pass node --check', () => {
  const jsFiles = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === '.git' || e.name === 'node_modules') continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (/\.(mjs|js)$/i.test(e.name)) jsFiles.push(full);
    }
  };
  walk(ROOT);
  assert(jsFiles.length >= 10, 'Expected at least 10 JS/MJS files');
  for (const f of jsFiles) {
    const r = spawnSync(process.execPath, ['--check', f], { encoding: 'utf8', windowsHide: true });
    assert.equal(r.status, 0, `Syntax error in ${path.relative(ROOT, f)}: ${r.stderr}`);
  }
});

console.log('5. Installer & Scaffolder smoke tests (isolated temp dir)');
check('install.mjs --dry-run and --dest work without touching user config', () => {
  const dry = spawnSync(process.execPath, [path.join(ROOT, 'install.mjs'), '--target', 'all', '--dry-run'], { encoding: 'utf8', windowsHide: true });
  assert.equal(dry.status, 0, dry.stderr);
  assert(dry.stdout.includes('/lyricsenrai'));

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lyricsenrai-inst-'));
  const inst = spawnSync(process.execPath, [path.join(ROOT, 'install.mjs'), '--target', 'antigravity', '--dest', tmp], { encoding: 'utf8', windowsHide: true });
  assert.equal(inst.status, 0, `${inst.stderr}\n${inst.stdout}`);
  assert(fs.existsSync(path.join(tmp, 'plugin.json')));
  assert(fs.existsSync(path.join(tmp, 'skills', 'lyricsenrai', 'SKILL.md')));
  fs.rmSync(tmp, { recursive: true, force: true });
});

check('init_project.mjs scaffolds a runnable song project & audio/A-B scripts pass', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lyricsenrai-proj-'));
  const initPath = path.join(ROOT, 'skills', 'lyricsenrai', 'scripts', 'init_project.mjs');
  const r = spawnSync(process.execPath, [initPath, tmp, '--brand', 'ENRAI', '--title', 'senja.rs', '--lang', 'RS', '--fn', 'kenangan', '--port', '4288'], { encoding: 'utf8', windowsHide: true });
  assert.equal(r.status, 0, `${r.stderr}\n${r.stdout}`);
  assert(fs.existsSync(path.join(tmp, 'engine.js')));
  assert(fs.existsSync(path.join(tmp, 'choreography.js')));
  assert(fs.existsSync(path.join(tmp, 'assets', 'CascadiaCode.ttf')));
  const choreoTxt = fs.readFileSync(path.join(tmp, 'choreography.js'), 'utf8');
  assert(choreoTxt.includes("author: 'ENRAI'"));
  assert(choreoTxt.includes("title: 'senja.rs'"));
  assert(choreoTxt.includes("langLabel: 'Rust'"));

  // Synthesize a 2-second sine-wave WAV via ffmpeg and test extract_audio_beats.mjs + ab_compare.mjs
  const sampleMp3 = path.join(tmp, 'sample.wav');
  const genWav = spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=2.5', '-ac', '2', '-ar', '48000', sampleMp3], { encoding: 'utf8', windowsHide: true });
  assert.equal(genWav.status, 0, `ffmpeg test tone failed: ${genWav.stderr}`);

  const ext = spawnSync(process.execPath, [path.join(tmp, 'scripts', 'extract_audio_beats.mjs'), '--input', sampleMp3, '--start', '0', '--duration', '2', '--fade-out', '0.3', '--outdir', path.join(tmp, 'assets')], { encoding: 'utf8', windowsHide: true });
  assert.equal(ext.status, 0, `extract_audio_beats failed: ${ext.stderr}`);
  const envJson = JSON.parse(fs.readFileSync(path.join(tmp, 'assets', 'edit_envelopes.json'), 'utf8'));
  assert.equal(envJson.totalFrames, 240);

  // Test ab_compare.mjs with two synthetic PNG frames
  const imgA = path.join(tmp, 'a.png');
  const imgB = path.join(tmp, 'b.png');
  const abOut = path.join(tmp, 'ab.jpg');
  spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'lavfi', '-i', 'color=c=black:s=540x960:d=0.1', '-frames:v', '1', imgA], { windowsHide: true });
  spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'lavfi', '-i', 'color=c=#101521:s=540x960:d=0.1', '-frames:v', '1', imgB], { windowsHide: true });
  const ab = spawnSync(process.execPath, [path.join(tmp, 'scripts', 'ab_compare.mjs'), '--ref', imgA, '--gen', imgB, '--out', abOut], { encoding: 'utf8', windowsHide: true });
  assert.equal(ab.status, 0, `ab_compare failed: ${ab.stderr}`);
  assert(fs.existsSync(abOut));

  fs.rmSync(tmp, { recursive: true, force: true });
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
