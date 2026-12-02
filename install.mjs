#!/usr/bin/env node
// ============================================================================
// LYRICSENRAI UNIVERSAL INSTALLER — By Enrai (enraidev)
// Installs LyricsEnrai (/lyricsenrai) for Antigravity, Claude Code, or Codex.
//
// Usage:
//   node install.mjs [--target antigravity|claude|codex|all] [--dest <custom-dir>] [--dry-run]
// ============================================================================

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const HOME = os.homedir();

function parseArgs(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const k = argv[i].slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true';
      flags[k] = v;
    }
  }
  return flags;
}

const flags = parseArgs(process.argv.slice(2));
if (flags.help) {
  console.log('Usage: node install.mjs [--target antigravity|antigravity-skill|claude|codex|all] [--dest <dir>] [--dry-run]');
  process.exit(0);
}

const target = String(flags.target || 'antigravity').toLowerCase();
const dryRun = flags['dry-run'] === 'true';

function copyPluginBundle(destDir) {
  const items = ['plugin.json', 'assets', 'skills', 'README.md', 'README.id.md', 'LICENSE'];
  if (dryRun) return items.map((x) => path.join(destDir, x));
  fs.mkdirSync(destDir, { recursive: true });
  for (const item of items) {
    const src = path.join(ROOT, item);
    if (fs.existsSync(src)) {
      fs.cpSync(src, path.join(destDir, item), { recursive: true, force: true });
    }
  }
  return items;
}

function copySkillOnly(destDir) {
  const src = path.join(ROOT, 'skills', 'lyricsenrai');
  if (dryRun) return [destDir];
  fs.mkdirSync(path.dirname(destDir), { recursive: true });
  fs.cpSync(src, destDir, { recursive: true, force: true });
  return [destDir];
}

const installed = [];

if (flags.dest) {
  const customDest = path.resolve(flags.dest);
  if (target === 'antigravity') {
    copyPluginBundle(customDest);
    installed.push({ platform: 'antigravity-plugin', path: customDest, command: '/lyricsenrai' });
  } else {
    copySkillOnly(customDest);
    installed.push({ platform: target, path: customDest, command: '/lyricsenrai' });
  }
} else {
  if (target === 'antigravity' || target === 'all') {
    const dest = path.join(HOME, '.gemini', 'config', 'plugins', 'lyricsenrai');
    copyPluginBundle(dest);
    installed.push({ platform: 'Antigravity (Plugin)', path: dest, command: '/lyricsenrai', ui: 'customization://lyricsenrai' });
  }
  if (target === 'antigravity-skill') {
    const dest = path.join(HOME, '.gemini', 'config', 'skills', 'lyricsenrai');
    copySkillOnly(dest);
    installed.push({ platform: 'Antigravity (Standalone Skill)', path: dest, command: '/lyricsenrai' });
  }
  if (target === 'claude' || target === 'all') {
    const dest = path.join(HOME, '.claude', 'skills', 'lyricsenrai');
    copySkillOnly(dest);
    installed.push({ platform: 'Claude Code (Skill + Slash Command)', path: dest, command: '/lyricsenrai' });
  }
  if (target === 'codex') {
    const dest = path.join(HOME, '.codex', 'skills', 'lyricsenrai');
    copySkillOnly(dest);
    installed.push({ platform: 'Codex (Skill)', path: dest, command: '/lyricsenrai' });
  }
}

if (!installed.length) {
  console.error(`Unknown --target "${target}". Expected: antigravity, antigravity-skill, claude, codex, or all.`);
  process.exit(1);
}

console.log(dryRun ? '=== LYRICSENRAI DRY-RUN INSTALL ===' : '=== LYRICSENRAI INSTALLED SUCCESSFULLY ===');
for (const entry of installed) {
  console.log(`  ✓ ${entry.platform}`);
  console.log(`    Path   : ${entry.path}`);
  console.log(`    Invoke : ${entry.command}`);
  if (entry.ui) console.log(`    Manage : ${entry.ui}`);
}

if (!dryRun) {
  const doctorPath = path.join(ROOT, 'skills', 'lyricsenrai', 'scripts', 'doctor.mjs');
  if (fs.existsSync(doctorPath)) {
    console.log('');
    spawnSync(process.execPath, [doctorPath], { stdio: 'inherit', windowsHide: true });
  }
}
