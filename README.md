<div align="center">

# 🧠 Claude Agent Memory Kit

**Give your AI agents superpowers: persistent memory, coordination, and creative identities**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3+-blue)](https://www.typescriptlang.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

[Quick Start](#-quick-start) • [Features](#-features) • [Documentation](#-documentation) • [Examples](#-examples) • [API](#-api-reference)

</div>

---

## 🎯 What is this?

The **Claude Agent Memory Kit** is a lightweight framework that gives AI agents (Claude Code, GPT-4, etc.) the ability to:

- 🗂️ **Remember where things are** - Never hardcode paths again
- 📝 **Track what they change** - One-liner changelog for every edit
- 🤖 **Have unique identities** - Auto-generated creative nicknames
- 🤝 **Coordinate with other agents** - Handoffs and live chat for parallel work

**Built for production** - Extracted from the [Mahana Mapper Engine](https://github.com/yourusername/mahana-mapper-engine), where multiple AI agents collaborate on a complex data pipeline.

---

## ✨ Features

### 🗂️ Frontbrain (Path Registry)

Stop hardcoding paths. Define once, use everywhere:

```typescript
// .frontbrain.json
{
  "paths": {
    "src": "src",
    "tests": "tests",
    "docs": "docs"
  }
}

// your-code.ts
import { getPaths } from './lib/frontbrain.js';
const paths = getPaths();
console.log(paths.src); // "src"
```

When you reorganize your project, just update `.frontbrain.json` instead of hunting through code.

### 📝 Rolling Log (Change Tracking)

Agents log every change to `docs/sessions/rolling.md`:

```typescript
import { logChange } from './lib/rolling-log.js';

logChange(process.cwd(), {
  area: 'pipeline',
  action: 'Process 100 entities',
  reason: 'User requested batch run',
  impact: '100 entities enriched',
  files: ['pipeline.ts', 'geocode.ts']
});
```

**Result:**
```markdown
## 2025-10-25

**14:30** `pipeline` Process 100 entities
*Reason:* User requested batch run
*Impact:* 100 entities enriched
*Files:* pipeline.ts, geocode.ts
```

High-level visibility without reading commits.

### 🤖 Agent Sessions (Creative Identities)

Each agent gets a unique nickname and session folder:

```bash
$ node init-agent.mjs

🤖 Agent initialized: Phoenix The Architect
   Powered by Sonnet 4.5
   Session: docs/sessions/agents/phoenix-the-architect-1025/
```

Makes it fun to track who did what across multiple sessions.

### 🤝 Live Coordination (Parallel Agents)

Run multiple agents simultaneously with seamless handoffs:

**Agent 1 (Phoenix)** completes a task:
```markdown
## 🔥 ACTIVE HANDOFF
**From**: Phoenix The Architect
**To**: Next Agent
**Task**: Run tests for BRREG integration
**Quick Start**: npm test -- brreg
```

**Agent 2 (Sage)** picks up instantly:
```bash
$ cat docs/sessions/live/active-tasks.md
# Sees Phoenix's handoff, continues work
```

---

## 🚀 Quick Start

### 1. Clone & Setup (2 min)

```bash
git clone https://github.com/mahana/claude-agent-memory-kit.git my-project
cd my-project
npm run setup
```

The setup wizard asks:
- Project name
- Custom directory paths
- Creates initial memory structure

### 2. Start Claude Code (1 min)

```bash
claude \
  --dangerously-skip-permissions \
  --append-system-prompt "$(cat .claude/system-prompt.txt)" \
  --model sonnet \
  --verbose
```

**Or create an alias:**
```bash
alias claude-agent='claude --dangerously-skip-permissions --append-system-prompt "$(cat .claude/system-prompt.txt)" --model sonnet --verbose'
```

### 3. Let the Agent Initialize (30 sec)

Claude automatically runs `node init-agent.mjs` and gets a creative identity:

```
🤖 Agent initialized: Raven The Pathfinder
   Powered by Sonnet 4.5
```

### 4. Start Working!

The agent now has 4 superpowers:

```typescript
// 1. Frontbrain - Never hardcode paths
const paths = getPaths();

// 2. Rolling Log - Track every change
logChange(process.cwd(), { area, action, reason, impact, files });

// 3. Agent Session - Creative identity
const identity = initAgentSession(process.cwd());

// 4. Live Coordination - Work with other agents
cat docs/sessions/live/active-tasks.md
```

---

## 📂 What's Created

```
my-project/
├── .frontbrain.json          # Path registry
├── .claude/
│   ├── system-prompt.txt     # Agent instructions
│   └── settings.local.json   # Permissions
├── docs/sessions/
│   ├── rolling.md            # Change log
│   ├── live/
│   │   ├── active-tasks.md   # Handoffs
│   │   └── chat.md           # Live chat
│   └── agents/               # Agent sessions
│       └── phoenix-the-architect-1025/
├── lib/
│   ├── frontbrain.ts         # Path API
│   ├── rolling-log.ts        # Logging API
│   └── agent-session.ts      # Agent identity
├── init-agent.mjs            # Agent init script
└── setup.mjs                 # Setup wizard
```

---

## 📖 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - 5-minute setup guide
- **[EXAMPLE-USAGE.md](EXAMPLE-USAGE.md)** - 10 practical examples
- **[CLAUDE.md](CLAUDE.md)** - Agent quick reference
- **[TEST.md](TEST.md)** - Verification guide

---

## 🎬 Examples

### Example 1: Using Frontbrain

```typescript
import { getPaths, getAbsolutePath } from './lib/frontbrain.js';

const paths = getPaths();
console.log(paths.src);  // "src"

const fullPath = getAbsolutePath(paths.src);
console.log(fullPath); // "/full/path/to/src"
```

### Example 2: Logging Changes

```typescript
import { logChange } from './lib/rolling-log.js';

processData();

logChange(process.cwd(), {
  area: 'pipeline',
  action: 'Process 100 entities',
  reason: 'User requested',
  impact: '100 entities enriched',
  files: ['pipeline.ts']
});
```

### Example 3: Agent Coordination

```bash
# Agent 1: Complete task and create handoff
echo "## 🔥 ACTIVE HANDOFF
**From**: Phoenix
**Task**: Deploy to production" >> docs/sessions/live/active-tasks.md

# Agent 2: Pick up handoff
cat docs/sessions/live/active-tasks.md
# Continue work...
```

See [EXAMPLE-USAGE.md](EXAMPLE-USAGE.md) for 10 detailed examples.

---

## 🛠️ API Reference

### Frontbrain

```typescript
// Get all paths
const paths = getPaths();

// Get absolute path
const fullPath = getAbsolutePath('src/index.ts');

// Read file using path key
const content = readFromPath('docs.sessions_rolling');

// Write scratch note
writeScratch('Finding', 'Bug is on line 42');

// Check for active handoffs
const handoff = checkHandoffs();

// Get recent changes
const recent = getRecentChanges(10);
```

### Rolling Log

```typescript
// Full entry
logChange(process.cwd(), {
  area: 'docs',
  action: 'Update README',
  reason: 'Add examples',
  impact: 'Clearer documentation',
  files: ['README.md']
});

// Quick log
quickLog(process.cwd(), 'tests', 'Add unit tests', ['test.ts']);
```

### Agent Session

```typescript
// Initialize agent (auto-generates nickname)
const identity = initAgentSession(process.cwd(), 'claude-sonnet-4-5');

console.log(identity.nickname); // "Phoenix The Architect"
console.log(identity.slug);     // "phoenix-the-architect-1025"

// Log to agent's session
logSessionChange(identity, 'Fixed bug', 'Line 42');

// Generate custom nickname
const nickname = generateNickname(); // "Sage The Pathfinder"
```

---

## 🎨 Customization

### Add Custom Paths

Edit `.frontbrain.json`:

```json
{
  "paths": {
    "src": "src",
    "tests": "tests",
    "data": {
      "input": "data/input",
      "output": "data/output"
    }
  }
}
```

### Change Agent Names

Edit `lib/agent-session.ts`:

```typescript
const FIRST_NAMES = ['Your', 'Custom', 'Names'];
const TITLES = ['The Boss', 'The Legend'];
```

### Customize System Prompt

Edit `.claude/system-prompt.txt`:

```
You are an autonomous AI agent for [YOUR PROJECT].

CRITICAL FIRST STEPS:
1. Run: cat docs/sessions/live/active-tasks.md
2. Run: node init-agent.mjs
3. [Your custom instructions]
```

---

## 📝 Best Practices

1. **Always check handoffs first**
   ```bash
   cat docs/sessions/live/active-tasks.md
   ```

2. **Log every change**
   ```typescript
   logChange(process.cwd(), { area, action, reason, impact, files });
   ```

3. **Update live chat when working in parallel**
   ```markdown
   **Phoenix:** Starting deployment (15:30)
   **Phoenix:** ✅ Deployment successful (16:00)
   ```

4. **Create clear handoffs**
   - Include: From/To, Task, Context, Quick Start

---

## 🚀 Advanced Usage

### Parallel Agents (Multiple Sessions)

Run 2+ agents simultaneously:

**Terminal 1:**
```bash
claude-agent  # Becomes "Phoenix The Architect"
```

**Terminal 2:**
```bash
claude-agent  # Becomes "Sage The Explorer"
```

Both coordinate via `docs/sessions/live/` files.

### TypeScript Integration

```bash
npm install --save-dev typescript @types/node
npx tsc  # Compile lib/ to dist/
```

### Use as Git Submodule

```bash
git submodule add https://github.com/mahana/claude-agent-memory-kit.git .memory
cd .memory && npm run setup
```

---

## 🤝 Contributing

Contributions welcome! This is a minimal, opinionated framework—keep it simple.

**Guidelines:**
- Keep files small and focused
- No dependencies (except Node.js built-ins)
- Maintain TypeScript types
- Document all functions

---

## 💡 FAQ

### Q: Do I need TypeScript?

No! All `.ts` files work as plain JavaScript (just ignore the types).

### Q: Can I use this with GPT-4 or other models?

Yes! The system is model-agnostic. Just update the system prompt.

### Q: How do I reset everything?

```bash
rm -rf docs/sessions/agents/*
rm docs/sessions/rolling.md
npm run setup
```

### Q: Can I use this in production?

Yes! This is extracted from a production system (Mahana Mapper Engine). For distributed agents, consider:
- Shared filesystem (NFS, S3)
- Database backend (adapt the API)
- Git-based coordination

### Q: What if two agents write simultaneously?

The rolling log appends atomically (`appendFileSync`). For `active-tasks.md`, use file locking or manual coordination.

---

## 📜 License

MIT © 2025 Mahana

---

## 🌟 Credits

Built with ❤️ by the Mahana team for AI agents working on real projects.

Inspired by production use in the [Mahana Mapper Engine](https://github.com/mahana/mahana-mapper-engine), where multiple AI agents collaborate on a Norwegian tourism data pipeline.

---

## 🔗 Links

- **Documentation**: [QUICKSTART.md](QUICKSTART.md) • [EXAMPLE-USAGE.md](EXAMPLE-USAGE.md)
- **GitHub**: [github.com/mahana/claude-agent-memory-kit](https://github.com/mahana/claude-agent-memory-kit)
- **Issues**: [Report a bug](https://github.com/mahana/claude-agent-memory-kit/issues)
- **Discussions**: [Join the conversation](https://github.com/mahana/claude-agent-memory-kit/discussions)

---

<div align="center">

**Ready to give your agents superpowers?**

[Get Started →](#-quick-start) • [View Examples →](EXAMPLE-USAGE.md) • [Read Docs →](QUICKSTART.md)

**Star ⭐ this repo if you find it useful!**

</div>
