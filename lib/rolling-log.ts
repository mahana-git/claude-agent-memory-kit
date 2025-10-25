/**
 * Rolling Change Log
 *
 * Tiny one-liner change tracking for high-level visibility.
 * Agents append to docs/sessions/rolling.md after making changes.
 */

import { appendFileSync, existsSync, writeFileSync, readFileSync } from 'fs';
import { join } from 'path';

export interface RollingLogEntry {
  area: string; // 'engine', 'providers', 'docs', etc.
  action: string; // Brief description of change
  reason: string; // Why this change was made
  impact: string; // What's affected
  files: string[]; // Files modified
}

/**
 * Format timestamp as HH:MM
 */
function getTimeStamp(): string {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

/**
 * Format date as YYYY-MM-DD
 */
function getDateStamp(): string {
  const now = new Date();
  return now.toISOString().split('T')[0]!;
}

/**
 * Initialize rolling.md if it doesn't exist
 */
function ensureRollingLogExists(repoRoot: string): string {
  const rollingPath = join(repoRoot, 'docs', 'sessions', 'rolling.md');

  if (!existsSync(rollingPath)) {
    const initialContent = `# Rolling Change Log

High-level one-liner tracking of all changes across the project.

---

## ${getDateStamp()}

`;
    writeFileSync(rollingPath, initialContent);
  }

  return rollingPath;
}

/**
 * Check if we need a new date header
 */
function needsDateHeader(rollingPath: string): boolean {
  const content = readFileSync(rollingPath, 'utf-8');
  const today = getDateStamp();
  return !content.includes(`## ${today}`);
}

/**
 * Append entry to rolling.md
 */
export function logChange(
  repoRoot: string,
  entry: RollingLogEntry
): void {
  const rollingPath = ensureRollingLogExists(repoRoot);

  // Add date header if needed
  if (needsDateHeader(rollingPath)) {
    appendFileSync(rollingPath, `\n## ${getDateStamp()}\n\n`);
  }

  // Format entry
  const timestamp = getTimeStamp();
  const logEntry =
    `**${timestamp}** \`${entry.area}\` ${entry.action}  \n` +
    `*Reason:* ${entry.reason}  \n` +
    `*Impact:* ${entry.impact}  \n` +
    `*Files:* ${entry.files.join(', ')}  \n\n`;

  appendFileSync(rollingPath, logEntry);

  console.log(`✏️  Logged to rolling.md: ${entry.area} - ${entry.action}`);
}

/**
 * Quick helper for simple one-line logs
 */
export function quickLog(
  repoRoot: string,
  area: string,
  action: string,
  files: string[]
): void {
  logChange(repoRoot, {
    area,
    action,
    reason: 'Update requested',
    impact: `Modified ${files.length} file(s)`,
    files,
  });
}
