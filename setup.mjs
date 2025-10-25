#!/usr/bin/env node
/**
 * First-run setup wizard for Claude Agent Memory Kit
 *
 * Helps users customize their memory system for their project
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

console.log('\n🧠 CLAUDE AGENT MEMORY KIT - SETUP WIZARD');
console.log('==========================================\n');

console.log('Welcome! This wizard will help you customize the memory system for your project.\n');

async function setup() {
  // Get project info
  const projectName = await question('Project name: ');
  const projectDescription = await question('Project description (optional): ');

  console.log('\n📂 Directory Structure');
  console.log('The memory kit uses the following directories:');
  console.log('  - docs/sessions/rolling.md - Change log');
  console.log('  - docs/sessions/live/ - Agent coordination');
  console.log('  - docs/sessions/agents/ - Individual agent sessions');
  console.log('  - docs/sessions/scratch/ - Quick notes\n');

  const customDirs = await question('Add custom directories to .frontbrain.json? (y/n): ');

  const customPaths = {};
  if (customDirs.toLowerCase() === 'y') {
    console.log('\nEnter custom paths (press Enter with empty key to finish):');
    while (true) {
      const key = await question('  Path key (e.g., "src", "tests"): ');
      if (!key) break;
      const value = await question(`  Path value for "${key}": `);
      customPaths[key] = value;
    }
  }

  // Update .frontbrain.json
  const frontbrainPath = join(process.cwd(), '.frontbrain.json');
  const frontbrain = JSON.parse(readFileSync(frontbrainPath, 'utf-8'));

  frontbrain.project_name = projectName;
  frontbrain.project_description = projectDescription;
  frontbrain.last_updated = new Date().toISOString().split('T')[0];

  // Add custom paths
  if (Object.keys(customPaths).length > 0) {
    frontbrain.paths = { ...frontbrain.paths, ...customPaths };
  }

  writeFileSync(frontbrainPath, JSON.stringify(frontbrain, null, 2));

  console.log('\n✅ Updated .frontbrain.json');

  // Create initial files
  console.log('\n📝 Creating initial files...');

  const repoRoot = process.cwd();

  // Ensure directories exist
  mkdirSync(join(repoRoot, 'docs', 'sessions', 'live'), { recursive: true });
  mkdirSync(join(repoRoot, 'docs', 'sessions', 'agents'), { recursive: true });
  mkdirSync(join(repoRoot, 'docs', 'sessions', 'scratch'), { recursive: true });

  // Create rolling.md
  const rollingPath = join(repoRoot, 'docs', 'sessions', 'rolling.md');
  if (!existsSync(rollingPath)) {
    const rollingContent = `# Rolling Change Log

High-level one-liner tracking of all changes across ${projectName}.

---

## ${new Date().toISOString().split('T')[0]}

**00:00** \`setup\` Initialized Claude Agent Memory Kit
*Reason:* First-time setup
*Impact:* Memory systems ready for agent use
*Files:* .frontbrain.json, docs/sessions/

`;
    writeFileSync(rollingPath, rollingContent);
    console.log('  ✓ Created docs/sessions/rolling.md');
  }

  // Create active-tasks.md
  const tasksPath = join(repoRoot, 'docs', 'sessions', 'live', 'active-tasks.md');
  if (!existsSync(tasksPath)) {
    const tasksContent = `# Active Tasks

Track what each agent is currently working on during parallel sessions.

**Last Updated**: ${new Date().toISOString().split('T')[0]}

---

## 🔥 ACTIVE HANDOFF

**From**: Setup Wizard
**To**: First Agent
**Task**: Start working on ${projectName}
**Status**: Ready to begin

---

## Currently Active

| Agent | Task | Status | ETA |
|-------|------|--------|-----|
| (none) | - | - | - |

---

## Completed Today

- ✅ Setup memory system
`;
    writeFileSync(tasksPath, tasksContent);
    console.log('  ✓ Created docs/sessions/live/active-tasks.md');
  }

  // Create chat.md
  const chatPath = join(repoRoot, 'docs', 'sessions', 'live', 'chat.md');
  if (!existsSync(chatPath)) {
    const chatContent = `# Live Agent Chat

Quick coordination between parallel agents working on ${projectName}.

**Last Updated**: ${new Date().toISOString()}

---

**Setup Wizard:** Memory system initialized! First agent can start by running \`node init-agent.mjs\`

`;
    writeFileSync(chatPath, chatContent);
    console.log('  ✓ Created docs/sessions/live/chat.md');
  }

  // Create .gitignore
  const gitignorePath = join(repoRoot, '.gitignore');
  const gitignoreAdditions = `
# Claude Agent Memory Kit
docs/sessions/scratch/
`;

  if (existsSync(gitignorePath)) {
    const existing = readFileSync(gitignorePath, 'utf-8');
    if (!existing.includes('Claude Agent Memory Kit')) {
      writeFileSync(gitignorePath, existing + gitignoreAdditions);
      console.log('  ✓ Updated .gitignore');
    }
  } else {
    writeFileSync(gitignorePath, gitignoreAdditions.trim() + '\n');
    console.log('  ✓ Created .gitignore');
  }

  // Summary
  console.log('\n🎉 SETUP COMPLETE!\n');
  console.log('Next steps:');
  console.log('  1. Start Claude Code with:');
  console.log('     claude --dangerously-skip-permissions \\');
  console.log('       --append-system-prompt "$(cat .claude/system-prompt.txt)" \\');
  console.log('       --model sonnet \\');
  console.log('       --verbose\n');
  console.log('  2. The agent will automatically initialize with: node init-agent.mjs\n');
  console.log('  3. Read README.md for full documentation\n');

  console.log('Memory System Files:');
  console.log('  📋 .frontbrain.json - Path registry');
  console.log('  📝 docs/sessions/rolling.md - Change log');
  console.log('  🤝 docs/sessions/live/ - Agent coordination');
  console.log('  🤖 docs/sessions/agents/ - Individual sessions\n');

  rl.close();
}

setup().catch(err => {
  console.error('Setup failed:', err);
  rl.close();
  process.exit(1);
});
