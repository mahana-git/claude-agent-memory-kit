#!/bin/bash
# Auto-initialization script for Claude Code agents
# This outputs the essential context that should be loaded

echo "🤖 CLAUDE AGENT MEMORY KIT - AUTO CONTEXT"
echo "========================================"
echo ""

# Show active handoff
if [ -f "docs/sessions/live/active-tasks.md" ]; then
  echo "📋 ACTIVE HANDOFF:"
  head -50 docs/sessions/live/active-tasks.md
  echo ""
fi

# Show recent changes
if [ -f "docs/sessions/rolling.md" ]; then
  echo "📜 RECENT CHANGES (last 20):"
  tail -20 docs/sessions/rolling.md
  echo ""
fi

# Quick status
echo "✅ QUICK STATUS:"
echo "   Memory systems: OPERATIONAL"
echo "   Frontbrain: .frontbrain.json"
echo "   Rolling log: docs/sessions/rolling.md"
echo ""
echo "🚀 INITIALIZE WITH: node init-agent.mjs"
echo "📖 FULL GUIDE: cat README.md"
echo ""
