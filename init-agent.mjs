#!/usr/bin/env node
/**
 * Initialize Agent Session
 *
 * Creates a unique agent identity with nickname and session folder
 */

import { mkdirSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

// Fun first names
const FIRST_NAMES = [
  'Atlas', 'Cipher', 'Echo', 'Felix', 'Nova',
  'Orion', 'Phoenix', 'Sage', 'Quinn', 'Raven',
  'Storm', 'Zephyr', 'Luna', 'Dash', 'Koda'
];

// Creative titles
const TITLES = [
  'The Architect', 'The Navigator', 'The Weaver', 'The Guardian',
  'The Pioneer', 'The Sage', 'The Explorer', 'The Maestro',
  'The Craftsman', 'The Pathfinder'
];

// Alternative descriptors
const DESCRIPTORS = [
  'Coder', 'Mapper', 'Scribe', 'Fixer', 'Seeker',
  'Crafter', 'Hacker', 'Wizard', 'Ninja', 'Guru'
];

function randomChoice(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function generateNickname() {
  const firstName = randomChoice(FIRST_NAMES);
  if (Math.random() > 0.5) {
    return `${firstName} ${randomChoice(TITLES)}`;
  } else {
    return `${firstName} ${randomChoice(DESCRIPTORS)}`;
  }
}

function nicknameToSlug(nickname) {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const dateSlug = `${month}${day}`;

  return nickname
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    + `-${dateSlug}`;
}

// Initialize session
const repoRoot = process.cwd();
const modelId = 'claude-sonnet-4-5-20250929';
const model = 'Sonnet 4.5';
const slogan = 'Powered by Sonnet 4.5';

const nickname = generateNickname();
const slug = nicknameToSlug(nickname);
const sessionFolder = join(repoRoot, 'docs', 'sessions', 'agents', slug);

// Create folder
if (!existsSync(sessionFolder)) {
  mkdirSync(sessionFolder, { recursive: true });
}

// Create session.md
const now = new Date().toISOString();
const sessionContent = `# ${nickname}

**Model**: ${model}
**Slogan**: ${slogan}
**Started**: ${now}

---

## Session Log

This folder tracks work done by ${nickname} during this session.

### Tasks Completed
- [ ] Initialize agent session (this!)

### Files Modified
- docs/sessions/agents/${slug}/session.md
- docs/sessions/agents/${slug}/changes.log

### Notes
Session initialized successfully. Ready to work!
`;

writeFileSync(join(sessionFolder, 'session.md'), sessionContent);

// Create changes.log
const changesContent = `# Changes Log - ${nickname}

Started: ${now}

[00:00] Initialized agent session
`;

writeFileSync(join(sessionFolder, 'changes.log'), changesContent);

console.log(`\n🤖 Agent initialized: ${nickname}`);
console.log(`   ${slogan}`);
console.log(`   Session: docs/sessions/agents/${slug}/\n`);

// Output identity for reference
console.log(`Nickname: ${nickname}`);
console.log(`Slug: ${slug}`);
console.log(`Session folder: ${sessionFolder}\n`);
