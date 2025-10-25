# Claude Agent Memory Kit - Quick Start

**CRITICAL**: Before doing anything, run these commands:

```bash
cat docs/sessions/live/active-tasks.md
node init-agent.mjs
```

This gives you:
- ✅ Active handoffs (what to do next)
- ✅ Your agent identity & creative nickname
- ✅ Full context from last session

## Your Superpowers

1. **Frontbrain** - Never hardcode paths
   ```typescript
   import { getPaths } from './lib/frontbrain.js';
   const paths = getPaths();
   ```

2. **Rolling Log** - Track every change
   ```typescript
   import { logChange } from './lib/rolling-log.js';
   logChange(process.cwd(), { area, action, reason, impact, files });
   ```

3. **Agent Session** - Your creative identity
   ```bash
   node init-agent.mjs  # Get nickname like "Phoenix The Architect"
   ```

4. **Live Coordination** - Work with other agents
   - Check: `cat docs/sessions/live/active-tasks.md`
   - Update: `docs/sessions/live/chat.md`

See full guide: `cat README.md`

## Important Notes

- **ALWAYS** check `active-tasks.md` for handoffs first
- **ALWAYS** log changes to `rolling.md` after modifying files
- **ALWAYS** update `live/chat.md` when working in parallel

Built with ❤️ for AI agents
