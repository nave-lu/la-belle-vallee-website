/**
 * Build-Kennung (Standard 13.2): Commit-Zeit und SHA des Stands, aus dem gebaut wird.
 * Der Admin vergleicht später <meta name="bellevallee-build"> mit der Commit-Zeit von GitHub.
 */
import { execSync } from 'node:child_process';
import { hoursData } from './hours';
import { zoned } from './hours-core';

function git(cmd: string): string | null {
  try {
    return execSync(`git ${cmd}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || null;
  } catch {
    return null;
  }
}

export const buildCommit = process.env.GITHUB_SHA || git('rev-parse HEAD') || 'unbekannt';
export const buildTime = git('log -1 --format=%cI') || new Date().toISOString();
/** Tag des Builds in Luxemburger Zeit (Advent, Sondertage, Ausverkauft) */
export const buildDay = zoned(new Date(), hoursData.tz).iso;
