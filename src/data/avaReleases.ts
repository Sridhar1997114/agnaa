/**
 * Single source of truth for AVA v2 installer downloads.
 *
 * Branded agnaa.in URLs redirect via next.config.mjs to the GitHub Release CDN
 * on Sridhar1997114/agnaa (tag: ava-v2.0). Override via NEXT_PUBLIC_AVA_* env
 * vars on Vercel if migrating binaries to Cloudflare R2 or Vercel Blob.
 */

export interface AvaInstallerAsset {
  filename: string;
  sizeLabel: string;
  url: string;
  available: boolean;
  note?: string;
}

export const AVA_RELEASE_TAG = 'ava-v2.0';
export const AVA_RELEASE_BASE = `https://github.com/Sridhar1997114/agnaa/releases/download/${AVA_RELEASE_TAG}`;

const macDmgUrl = process.env.NEXT_PUBLIC_AVA_MACOS_DMG_URL?.trim() || '';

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
      '/downloads/AVA-Web-Setup.exe',
    available: true,
    note: 'Installs AVA + downloads local Parakeet AI model during setup',
  } satisfies AvaInstallerAsset,
  windowsOffline: {
    filename: 'AVA-Setup.exe',
    sizeLabel: '685 MB',
    url:
      process.env.NEXT_PUBLIC_AVA_WINDOWS_OFFLINE_URL?.trim() ||
      '/downloads/AVA-Setup.exe',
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
