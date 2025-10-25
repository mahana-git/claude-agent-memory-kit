# Testing the Claude Agent Memory Kit

Quick verification that everything works.

---

## Test 1: Run Setup Wizard

```bash
npm run setup
```

Expected:
- Prompts for project name
- Prompts for description
- Prompts for custom paths
- Creates initial files

---

## Test 2: Initialize Agent

```bash
node init-agent.mjs
```

Expected output:
```
🤖 Agent initialized: [Random Nickname]
   Powered by Sonnet 4.5
   Session: docs/sessions/agents/[slug]/

Nickname: [Random Nickname]
Slug: [slug]
Session folder: [full path]
```

Expected files created:
- `docs/sessions/agents/[slug]/session.md`
- `docs/sessions/agents/[slug]/changes.log`

---

## Test 3: Import Libraries (Node.js)

```javascript
// test.mjs
import { getPaths } from './lib/frontbrain.js';
import { logChange } from './lib/rolling-log.js';
import { generateNickname } from './lib/agent-session.js';

// Test frontbrain
const paths = getPaths();
console.log('✅ Frontbrain:', paths.docs.sessions);

// Test rolling log
logChange(process.cwd(), {
  area: 'test',
  action: 'Test log entry',
  reason: 'Verification',
  impact: 'None',
  files: ['test.mjs']
});
console.log('✅ Rolling log');

// Test agent session
const nickname = generateNickname();
console.log('✅ Agent session:', nickname);

console.log('\n✅ All tests passed!');
```

Run:
```bash
node test.mjs
```

---

## Test 4: TypeScript Compilation

```bash
# Install dependencies
npm install --save-dev typescript @types/node

# Compile
npx tsc

# Check output
ls -la dist/
```

Expected:
- `dist/frontbrain.js`
- `dist/frontbrain.d.ts`
- `dist/rolling-log.js`
- `dist/rolling-log.d.ts`
- `dist/agent-session.js`
- `dist/agent-session.d.ts`

---

## Test 5: Claude Code Integration

```bash
# Start Claude Code
claude \
  --dangerously-skip-permissions \
  --append-system-prompt "$(cat .claude/system-prompt.txt)" \
  --model sonnet \
  --verbose
```

Expected:
- Agent auto-runs `node init-agent.mjs`
- Agent has access to memory systems
- Agent can check `docs/sessions/live/active-tasks.md`

---

## Test 6: File Structure

```bash
find . -type f -name "*.md" -o -name "*.json" -o -name "*.mjs" -o -name "*.ts" | grep -v node_modules | sort
```

Expected files:
- `.frontbrain.json`
- `.claude/system-prompt.txt`
- `.claude/settings.local.json`
- `.claude/auto-init.sh`
- `CLAUDE.md`
- `README.md`
- `EXAMPLE-USAGE.md`
- `QUICKSTART.md`
- `LICENSE`
- `package.json`
- `tsconfig.json`
- `init-agent.mjs`
- `setup.mjs`
- `lib/frontbrain.ts`
- `lib/rolling-log.ts`
- `lib/agent-session.ts`
- `lib/index.ts`

---

## Test 7: Git Status

```bash
git status
```

Expected:
- Clean working directory
- All files tracked (except scratch/)

---

## Verification Checklist

- [ ] Setup wizard runs successfully
- [ ] `init-agent.mjs` creates agent session
- [ ] Libraries can be imported in Node.js
- [ ] TypeScript compiles without errors
- [ ] Claude Code can load system prompt
- [ ] All documentation files present
- [ ] Git repository initialized

---

**If all tests pass, the kit is ready to use!** ✅
