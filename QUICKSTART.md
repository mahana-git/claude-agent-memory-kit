# 🚀 Quick Start (5 minutes)

Get your AI agents up and running with memory superpowers in 5 minutes.

---

## Step 1: Clone & Setup (2 min)

```bash
# Clone the repo
git clone https://github.com/yourusername/claude-agent-memory-kit.git my-project
cd my-project

# Run setup wizard
npm run setup
```

**Setup wizard asks:**
- Project name
- Project description (optional)
- Custom directories (optional)

Creates:
- `.frontbrain.json` - Path registry
- `docs/sessions/` - Memory folders
- `.gitignore` - Ignores scratch notes

---

## Step 2: Start Claude Code (1 min)

```bash
claude \
  --dangerously-skip-permissions \
  --append-system-prompt "$(cat .claude/system-prompt.txt)" \
  --model sonnet \
  --verbose
```

**Or create an alias:**

```bash
# Add to ~/.bashrc or ~/.zshrc
alias claude-agent='claude --dangerously-skip-permissions --append-system-prompt "$(cat .claude/system-prompt.txt)" --model sonnet --verbose'

# Then just run:
claude-agent
```

---

## Step 3: Let the Agent Initialize (30 sec)

Claude automatically runs:

```bash
node init-agent.mjs
```

Output:
```
🤖 Agent initialized: Phoenix The Architect
   Powered by Sonnet 4.5
   Session: docs/sessions/agents/phoenix-the-architect-1025/

Nickname: Phoenix The Architect
Slug: phoenix-the-architect-1025
Session folder: /path/to/docs/sessions/agents/phoenix-the-architect-1025
```

---

## Step 4: Start Working! (30 sec)

The agent now has 4 superpowers:

### 1. **Frontbrain** - Never hardcode paths

```typescript
import { getPaths } from './lib/frontbrain.js';
const paths = getPaths();
console.log(paths.docs.sessions); // "docs/sessions"
```

### 2. **Rolling Log** - Track every change

```typescript
import { logChange } from './lib/rolling-log.js';
logChange(process.cwd(), {
  area: 'pipeline',
  action: 'Process 100 entities',
  reason: 'User requested',
  impact: '100 entities enriched',
  files: ['pipeline.ts']
});
```

### 3. **Agent Session** - Creative identity

Each agent gets a unique nickname and session folder to track work.

### 4. **Live Coordination** - Work with other agents

Check handoffs:
```bash
cat docs/sessions/live/active-tasks.md
```

Post updates:
```bash
echo "**Phoenix:** Starting deployment" >> docs/sessions/live/chat.md
```

---

## What's Created

```
my-project/
├── .frontbrain.json          # Path registry
├── .claude/
│   ├── system-prompt.txt     # Agent instructions
│   └── settings.local.json   # Permissions
├── docs/
│   └── sessions/
│       ├── rolling.md        # Change log
│       ├── live/
│       │   ├── active-tasks.md  # Handoffs
│       │   └── chat.md          # Live chat
│       └── agents/           # Agent sessions
│           └── phoenix-the-architect-1025/
│               ├── session.md
│               └── changes.log
├── lib/
│   ├── frontbrain.ts         # Path API
│   ├── rolling-log.ts        # Logging API
│   └── agent-session.ts      # Agent identity
├── init-agent.mjs            # Agent init script
└── setup.mjs                 # Setup wizard
```

---

## Next Steps

1. **Read the guides:**
   - `README.md` - Full documentation
   - `EXAMPLE-USAGE.md` - Step-by-step examples
   - `CLAUDE.md` - Agent quick reference

2. **Customize:**
   - Edit `.frontbrain.json` to add your paths
   - Edit `.claude/system-prompt.txt` for custom instructions
   - Edit `lib/agent-session.ts` to customize agent names

3. **Use in your project:**
   - Import the libraries: `import { getPaths } from './lib/frontbrain.js'`
   - Log changes: `logChange(...)`
   - Check handoffs: `cat docs/sessions/live/active-tasks.md`

---

## Common Commands

```bash
# Initialize agent
node init-agent.mjs

# Start Claude with memory
claude --append-system-prompt "$(cat .claude/system-prompt.txt)" --model sonnet

# Check recent changes
tail -20 docs/sessions/rolling.md

# Check active handoffs
cat docs/sessions/live/active-tasks.md | grep "ACTIVE HANDOFF" -A 10

# See what agents are doing
cat docs/sessions/live/chat.md
```

---

## Tips

- ✅ Always check `active-tasks.md` for handoffs first
- ✅ Log every change to `rolling.md`
- ✅ Post updates to `chat.md` when working in parallel
- ✅ Use `.frontbrain.json` instead of hardcoding paths

---

**You're ready! Start coding with your AI agent.** 🎉

See `README.md` for full documentation.
