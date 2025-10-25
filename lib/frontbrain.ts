/**
 * Frontbrain - Central path registry for AI agents
 *
 * Prevents hardcoded paths and keeps agents up-to-date with repo structure
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

export interface FrontbrainConfig {
  version: string;
  last_updated: string;
  purpose: string;
  paths: {
    docs: {
      sessions: string;
      sessions_rolling: string;
      sessions_live: string;
      sessions_live_chat: string;
      sessions_live_tasks: string;
      sessions_agents: string;
      sessions_scratch: string;
    };
    [key: string]: any; // Allow custom paths
  };
  quick_checks: {
    active_handoffs: string;
    recent_changes: string;
    live_chat: string;
    [key: string]: string; // Allow custom checks
  };
  commands: {
    init_agent: string;
    [key: string]: string; // Allow custom commands
  };
}

let cachedConfig: FrontbrainConfig | null = null;

/**
 * Get frontbrain configuration
 */
export function getFrontbrain(repoRoot?: string): FrontbrainConfig {
  if (cachedConfig) {
    return cachedConfig;
  }

  const root = repoRoot || process.cwd();
  const configPath = join(root, '.frontbrain.json');

  if (!existsSync(configPath)) {
    throw new Error('.frontbrain.json not found - are you in the repo root?');
  }

  const config = JSON.parse(readFileSync(configPath, 'utf-8'));
  cachedConfig = config;
  return config;
}

/**
 * Get all paths from frontbrain
 */
export function getPaths(repoRoot?: string) {
  const config = getFrontbrain(repoRoot);
  return config.paths;
}

/**
 * Get absolute path from frontbrain relative path
 */
export function getAbsolutePath(relativePath: string, repoRoot?: string): string {
  const root = repoRoot || process.cwd();
  return join(root, relativePath);
}

/**
 * Write a scratch note for quick thoughts/findings
 *
 * @param title - Short title (will be slugified)
 * @param content - Markdown content
 * @param repoRoot - Optional repo root
 * @returns Path to created scratch file
 */
export function writeScratch(
  title: string,
  content: string,
  repoRoot?: string
): string {
  const paths = getPaths(repoRoot);
  const root = repoRoot || process.cwd();
  const scratchDir = getAbsolutePath(paths.docs.sessions_scratch, root);

  // Create scratch dir if doesn't exist
  if (!existsSync(scratchDir)) {
    mkdirSync(scratchDir, { recursive: true });
  }

  // Generate filename
  const timestamp = Date.now();
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const filename = `${timestamp}-${slug}.md`;
  const filepath = join(scratchDir, filename);

  // Write scratch file
  const fullContent = `# ${title}

**Created**: ${new Date().toISOString()}
**Type**: Scratch note

---

${content}
`;

  writeFileSync(filepath, fullContent);
  console.log(`✏️  Scratch note created: ${paths.docs.sessions_scratch}/${filename}`);

  return filepath;
}

/**
 * Get quick check commands
 */
export function getQuickChecks(repoRoot?: string) {
  const config = getFrontbrain(repoRoot);
  return config.quick_checks;
}

/**
 * Get common commands
 */
export function getCommands(repoRoot?: string) {
  const config = getFrontbrain(repoRoot);
  return config.commands;
}

/**
 * Read a file using frontbrain path
 *
 * @param pathKey - Dot-notation path key (e.g., 'docs.sessions_rolling')
 * @param repoRoot - Optional repo root
 */
export function readFromPath(pathKey: string, repoRoot?: string): string {
  const root = repoRoot || process.cwd();
  const paths = getPaths(root);

  // Parse path key
  const pathParts = pathKey.split('.');
  let target: any = paths;
  for (const part of pathParts) {
    target = target[part];
    if (!target) {
      throw new Error(`Invalid path key: ${pathKey}`);
    }
  }

  const filepath = getAbsolutePath(target as string, root);
  if (!existsSync(filepath)) {
    throw new Error(`File not found: ${filepath}`);
  }

  return readFileSync(filepath, 'utf-8');
}

/**
 * Check for active handoffs
 */
export function checkHandoffs(repoRoot?: string): string {
  const content = readFromPath('docs.sessions_live_tasks', repoRoot);
  const handoffMatch = content.match(/### 🔥 ACTIVE HANDOFF[\s\S]*?(?=\n---|\n###|$)/);

  if (handoffMatch) {
    return handoffMatch[0];
  }

  return 'No active handoffs';
}

/**
 * Get recent changes from rolling log
 */
export function getRecentChanges(lines = 10, repoRoot?: string): string {
  const content = readFromPath('docs.sessions_rolling', repoRoot);
  const allLines = content.split('\n');
  const recentLines = allLines.slice(-lines);
  return recentLines.join('\n');
}
