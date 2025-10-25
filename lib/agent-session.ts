/**
 * Agent Session Management
 *
 * Auto-generates creative nicknames and session folders for agents.
 * Each agent gets a unique identity with personality.
 */

import { mkdirSync, writeFileSync, existsSync, appendFileSync } from 'fs';
import { join } from 'path';

// Fun first names
const FIRST_NAMES = [
  'Atlas', 'Cipher', 'Echo', 'Felix', 'Nova',
  'Orion', 'Phoenix', 'Sage', 'Quinn', 'Raven',
  'Storm', 'Zephyr', 'Luna', 'Dash', 'Koda',
  'Jasper', 'Ruby', 'Finn', 'Blake', 'River'
];

// Creative titles/descriptors
const TITLES = [
  'The Architect', 'The Navigator', 'The Weaver', 'The Guardian',
  'The Pioneer', 'The Sage', 'The Explorer', 'The Maestro',
  'The Craftsman', 'The Pathfinder', 'The Oracle', 'The Builder',
  'The Sentinel', 'The Innovator', 'The Curator', 'The Maverick',
  'The Artisan', 'The Visionary', 'The Engineer', 'The Scholar'
];

// Alternative single-word descriptors
const DESCRIPTORS = [
  'Coder', 'Mapper', 'Scribe', 'Fixer', 'Seeker',
  'Crafter', 'Hacker', 'Wizard', 'Ninja', 'Guru',
  'Master', 'Ace', 'Pro', 'Legend', 'Champion'
];

function randomChoice<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]!;
}

function generateDateSlug(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${month}${day}`;
}

export interface AgentIdentity {
  nickname: string;
  slug: string;
  model: string;
  slogan: string;
  sessionFolder: string;
  created: string;
}

/**
 * Generate a creative agent nickname
 * Examples: "Phoenix The Architect", "Cipher Coder", "Nova The Guardian"
 */
export function generateNickname(): string {
  const firstName = randomChoice(FIRST_NAMES);

  // 50/50 chance between "Name The Title" or "Name Descriptor"
  if (Math.random() > 0.5) {
    const title = randomChoice(TITLES);
    return `${firstName} ${title}`;
  } else {
    const descriptor = randomChoice(DESCRIPTORS);
    return `${firstName} ${descriptor}`;
  }
}

/**
 * Convert nickname to filesystem-safe slug
 * "Phoenix The Architect" → "phoenix-the-architect-1022"
 */
export function nicknameToSlug(nickname: string): string {
  const dateSlug = generateDateSlug();
  return nickname
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    + `-${dateSlug}`;
}

/**
 * Get model name and create slogan
 * "claude-sonnet-4-5-20250929" → "Sonnet 4.5"
 */
export function getModelInfo(fullModelId?: string): { model: string; slogan: string } {
  if (!fullModelId) {
    return { model: 'Unknown Model', slogan: 'Powered by AI' };
  }

  // Parse model ID
  if (fullModelId.includes('sonnet-4-5')) {
    return { model: 'Sonnet 4.5', slogan: 'Powered by Sonnet 4.5' };
  } else if (fullModelId.includes('sonnet-3-5')) {
    return { model: 'Sonnet 3.5', slogan: 'Powered by Sonnet 3.5' };
  } else if (fullModelId.includes('opus')) {
    return { model: 'Opus', slogan: 'Powered by Opus' };
  } else if (fullModelId.includes('gpt-4')) {
    return { model: 'GPT-4', slogan: 'Powered by GPT-4' };
  } else if (fullModelId.includes('gemini')) {
    return { model: 'Gemini', slogan: 'Powered by Gemini' };
  }

  return { model: 'AI Agent', slogan: 'Powered by AI' };
}

/**
 * Initialize agent session with auto-generated nickname
 */
export function initAgentSession(
  repoRoot: string,
  modelId?: string
): AgentIdentity {
  const nickname = generateNickname();
  const slug = nicknameToSlug(nickname);
  const { model, slogan } = getModelInfo(modelId);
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
- [ ] ...

### Files Modified
- ...

### Notes
...
`;

  writeFileSync(join(sessionFolder, 'session.md'), sessionContent);

  // Create changes.log
  const changesContent = `# Changes Log - ${nickname}

Started: ${now}

---
`;
  writeFileSync(join(sessionFolder, 'changes.log'), changesContent);

  const identity: AgentIdentity = {
    nickname,
    slug,
    model,
    slogan,
    sessionFolder,
    created: now,
  };

  console.log(`\n🤖 Agent initialized: ${nickname}`);
  console.log(`   ${slogan}`);
  console.log(`   Session: docs/sessions/agents/${slug}/\n`);

  return identity;
}

/**
 * Log a change to the agent's session
 */
export function logSessionChange(
  identity: AgentIdentity,
  action: string,
  details?: string
): void {
  const timestamp = new Date().toISOString().split('T')[1]!.slice(0, 8); // HH:MM:SS
  const entry = `[${timestamp}] ${action}${details ? `\n  ${details}` : ''}\n`;

  const logPath = join(identity.sessionFolder, 'changes.log');
  appendFileSync(logPath, entry);
}
