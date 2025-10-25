# Example Usage Guide

Step-by-step examples showing how to use the Claude Agent Memory Kit.

---

## Example 1: First-Time Setup

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/claude-agent-memory-kit.git my-ai-project
cd my-ai-project

# 2. Run setup wizard
npm run setup

# Answer the prompts:
# Project name: My AI Project
# Project description: AI-powered data pipeline
# Add custom directories? y
#   Path key: src
#   Path value: src
#   Path key: (press Enter to finish)

# 3. Setup complete! Now start Claude Code
claude \
  --dangerously-skip-permissions \
  --append-system-prompt "$(cat .claude/system-prompt.txt)" \
  --model sonnet \
  --verbose

# 4. Claude automatically runs: node init-agent.mjs
# Output:
# 🤖 Agent initialized: Phoenix The Architect
#    Powered by Sonnet 4.5
#    Session: docs/sessions/agents/phoenix-the-architect-1025/
```

---

## Example 2: Using Frontbrain (Path Registry)

**Step 1:** Define paths in `.frontbrain.json`

```json
{
  "paths": {
    "docs": {
      "sessions": "docs/sessions",
      "sessions_rolling": "docs/sessions/rolling.md"
    },
    "src": "src",
    "tests": "tests",
    "data": "data/output"
  }
}
```

**Step 2:** Use in your code

```typescript
// my-script.ts
import { getPaths, getAbsolutePath } from './lib/frontbrain.js';

const paths = getPaths();

console.log(paths.src);  // "src"
console.log(paths.data); // "data/output"

// Get full path
const fullPath = getAbsolutePath(paths.src);
console.log(fullPath); // "/Users/you/my-ai-project/src"
```

**Step 3:** Read files using path keys

```typescript
import { readFromPath } from './lib/frontbrain.js';

// Read rolling.md
const changes = readFromPath('docs.sessions_rolling');
console.log(changes);
```

---

## Example 3: Logging Changes

```typescript
// src/pipeline.ts
import { logChange } from './lib/rolling-log.js';

// Do some work
processEntities();

// Log what you did
logChange(process.cwd(), {
  area: 'pipeline',
  action: 'Process 100 entities',
  reason: 'User requested batch run',
  impact: '100 entities enriched with GPS data',
  files: ['src/pipeline.ts', 'src/geocode.ts']
});
```

**Result in `docs/sessions/rolling.md`:**

```markdown
## 2025-10-25

**14:30** `pipeline` Process 100 entities
*Reason:* User requested batch run
*Impact:* 100 entities enriched with GPS data
*Files:* src/pipeline.ts, src/geocode.ts
```

---

## Example 4: Agent Session Management

```typescript
// src/agent.ts
import { initAgentSession, logSessionChange } from './lib/agent-session.js';

// Initialize agent (auto-generates nickname)
const agent = initAgentSession(process.cwd(), 'claude-sonnet-4-5');

console.log(agent.nickname);      // "Sage The Pathfinder"
console.log(agent.slug);          // "sage-the-pathfinder-1025"
console.log(agent.sessionFolder); // "/path/to/docs/sessions/agents/sage-the-pathfinder-1025"

// Log to agent's session
logSessionChange(agent, 'Started processing pipeline');
logSessionChange(agent, 'Fixed GPS bug', 'Line 42 in geocode.ts');
```

**Creates:**

```
docs/sessions/agents/sage-the-pathfinder-1025/
  ├── session.md
  └── changes.log
```

**changes.log:**

```
# Changes Log - Sage The Pathfinder

Started: 2025-10-25T14:30:00.000Z

[14:30:15] Started processing pipeline
[14:35:22] Fixed GPS bug
  Line 42 in geocode.ts
```

---

## Example 5: Parallel Agent Coordination

**Scenario:** Two agents working simultaneously

### Agent 1 (Phoenix) - Terminal 1

```bash
claude --model sonnet --append-system-prompt "$(cat .claude/system-prompt.txt)"

# Agent initializes as "Phoenix The Architect"
```

**Phoenix's work:**

1. Checks active-tasks.md (no handoff)
2. Starts working on Task A
3. Updates live/chat.md:

```markdown
**Phoenix The Architect:** Starting BRREG integration (14:30)
```

4. Completes Task A
5. Creates handoff in active-tasks.md:

```markdown
## 🔥 ACTIVE HANDOFF

**From**: Phoenix The Architect
**To**: Next Agent
**Task**: Run tests for BRREG integration
**Context**: Integration code complete, needs testing
**Quick Start**: npm test -- brreg
```

### Agent 2 (Sage) - Terminal 2

```bash
claude --model sonnet --append-system-prompt "$(cat .claude/system-prompt.txt)"

# Agent initializes as "Sage The Explorer"
```

**Sage's work:**

1. Checks active-tasks.md → Sees Phoenix's handoff
2. Updates live/chat.md:

```markdown
**Sage The Explorer:** Picked up Phoenix's handoff, running tests (15:00)
```

3. Runs tests
4. Updates active-tasks.md:

```markdown
## Completed Today

- ✅ BRREG integration (Phoenix)
- ✅ BRREG tests (Sage) - All passing!
```

---

## Example 6: Scratch Notes

```typescript
import { writeScratch } from './lib/frontbrain.js';

// Quick finding during debugging
writeScratch('GPS Bug Root Cause', `
Found it! The consensus geocoder wasn't being called.

Root cause:
- Line 42 in stage1.ts had early return
- Skipped consensus validation

Fix:
- Remove early return
- Always run consensus

Test results:
- Before: 60% GPS accuracy
- After: 95% GPS accuracy
`);
```

**Creates:** `docs/sessions/scratch/1729876543-gps-bug-root-cause.md`

**Auto-gitignored** (ephemeral notes)

---

## Example 7: Custom Paths in Frontbrain

**Add project-specific paths:**

```json
{
  "paths": {
    "docs": { ... },
    "src": {
      "main": "src",
      "pipeline": "src/pipeline",
      "utils": "src/utils"
    },
    "data": {
      "input": "data/input",
      "output": "data/output",
      "cache": "data/cache"
    },
    "scripts": "scripts",
    "config": "config"
  }
}
```

**Use nested paths:**

```typescript
const paths = getPaths();

console.log(paths.src.pipeline);  // "src/pipeline"
console.log(paths.data.output);   // "data/output"

// Read with nested keys
const config = readFromPath('config'); // reads config file
```

---

## Example 8: Integration with Existing Project

```bash
# 1. Clone into existing project
cd my-existing-project
git clone https://github.com/yourusername/claude-agent-memory-kit.git .memory
cd .memory

# 2. Run setup
npm run setup
# Project name: My Existing Project
# Add paths? y
#   src -> ../src
#   tests -> ../tests

# 3. Copy .claude/ to project root
cp -r .claude ../
cp .frontbrain.json ../
cp init-agent.mjs ../

# 4. Update .frontbrain.json paths
cd ..
# Edit .frontbrain.json to match your structure

# 5. Start Claude Code
claude --append-system-prompt "$(cat .claude/system-prompt.txt)" --model sonnet
```

---

## Example 9: TypeScript Compilation

```bash
# Install TypeScript
npm install --save-dev typescript @types/node

# Compile lib/
npx tsc

# Creates dist/ with compiled .js and .d.ts files
```

**Use compiled files:**

```typescript
// your-code.ts
import { getPaths, logChange } from './.memory/dist/index.js';

const paths = getPaths();
logChange(process.cwd(), { ... });
```

---

## Example 10: Git Workflow

```bash
# 1. Initialize git (if not already)
git init
git add .
git commit -m "Initial commit with Claude Agent Memory Kit"

# 2. Work with agents
node init-agent.mjs
# Agent does work...

# 3. Review changes
cat docs/sessions/rolling.md
cat docs/sessions/agents/*/session.md

# 4. Commit
git add .
git commit -m "feat: Add BRREG integration (Phoenix The Architect)"

# 5. Multiple agents create multiple session folders
ls docs/sessions/agents/
# phoenix-the-architect-1025/
# sage-the-explorer-1025/
# raven-the-pathfinder-1026/
```

---

## Tips & Tricks

### Tip 1: Quick Status Check

```bash
# See recent changes
tail -20 docs/sessions/rolling.md

# Check active handoffs
cat docs/sessions/live/active-tasks.md | grep "ACTIVE HANDOFF" -A 10

# See what all agents are doing
cat docs/sessions/live/chat.md
```

### Tip 2: Reset Agent Sessions

```bash
# Clear old sessions (keeps last 3)
cd docs/sessions/agents
ls -t | tail -n +4 | xargs rm -rf
```

### Tip 3: Create Alias

```bash
# Add to ~/.bashrc or ~/.zshrc
alias claude-agent='claude --dangerously-skip-permissions --append-system-prompt "$(cat .claude/system-prompt.txt)" --model sonnet --verbose'

# Usage
claude-agent
```

### Tip 4: Watch Rolling Log Live

```bash
# Terminal 1: Agent working
claude-agent

# Terminal 2: Watch changes
tail -f docs/sessions/rolling.md
```

---

## Common Workflows

### Workflow 1: Solo Agent Session

```bash
1. node init-agent.mjs         # Get identity
2. cat active-tasks.md         # Check handoffs (none)
3. Work on task
4. Log changes to rolling.md
5. Create handoff for next session
```

### Workflow 2: Parallel Agent Handoff

```bash
Agent A:
1. Complete task
2. Update active-tasks.md with handoff
3. Post to chat.md

Agent B:
1. Check active-tasks.md → See handoff
2. Post to chat.md (picked up)
3. Continue work
4. Mark handoff as complete
```

### Workflow 3: Long-Running Project

```bash
Week 1:
- Agent sessions: phoenix-1022, sage-1023, raven-1024

Week 2:
- Agent sessions: cipher-1029, luna-1030

Week 3:
- Review: cat docs/sessions/rolling.md
- See all work across 5 agents!
```

---

**Ready to build? Start with `npm run setup`!** 🚀
