/**
 * Single source of truth for AVA v2 installer downloads.
 *
 * Source binaries on workstation:
 * - Windows Web Setup (14.8 MB): D:\OPEN AI WHISPER\ava\version 2\AVA-Web-Setup.exe
 * - Windows Full Offline Setup (685 MB): D:\OPEN AI WHISPER\ava\version 2\AVA-Setup.exe
 * - macOS Lite DMG (Apple Silicon): built by .github/workflows/build-ava-v2.yml
 *
 * Note: .gitignore and .vercelignore currently exclude *.exe files, and 685 MB
 * exceeds GitHub's 100 MB git limit and Vercel static deployment limits.
 * Set the NEXT_PUBLIC_AVA_* env vars (or replace the fallback paths below)
 * once hosted on GitHub Releases, Cloudflare R2, or Vercel Blob.
 */

export interface AvaInstallerAsset {
  filename: string;
  sizeLabel: string;
  url: string;
  available: boolean;
  note?: string;
}

const macDmgUrl = process.env.NEXT_PUBLIC_AVA_MACOS_DMG_URL?.trim() || '';

export const AVA_RELEASE_TAG = 'ava-v2.0';
export const AVA_RELEASE_BASE = `https://github.com/Sridhar1997114/agnaa/releases/download/${AVA_RELEASE_TAG}`;

export const AVA_RELEASES = {
  version: 'v2.0',
  releaseTag: AVA_RELEASE_TAG,
  upiId: '8826214348@ybl',
  workflowPath: '.github/workflows/build-ava-v2.yml',
  windowsWeb: {
    filename: 'AVA-Web-Setup.exe',
    sizeLabel: '14.8 MB',
    url:
      process.env.NEXT_PUBLIC_AVA_WINDOWS_WEB_URL?.trim() ||
      `${AVA_RELEASE_BASE}/AVA-Web-Setup.exe`,
    available: true,
    note: 'Installs AVA + downloads local Parakeet AI model during setup',
  } satisfies AvaInstallerAsset,
  windowsOffline: {
    filename: 'AVA-Setup.exe',
    sizeLabel: '685 MB',
    url:
      process.env.NEXT_PUBLIC_AVA_WINDOWS_OFFLINE_URL?.trim() ||
      `${AVA_RELEASE_BASE}/AVA-Setup.exe`,
    available: true,
    note: 'Self-contained offline installer with Parakeet AI model pre-bundled',
  } satisfies AvaInstallerAsset,
  macOsLite: {
    filename: 'AVA-v2.0-macOS-Lite.dmg',
    sizeLabel: 'Apple Silicon',
    url: macDmgUrl,
    available: Boolean(macDmgUrl),
    note: 'macOS build coming next',
  } satisfies AvaInstallerAsset,
} as const;
