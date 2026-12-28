/**
 * Single source of truth for AVA v2 installer downloads.
 *
 * AVA-Web-Setup.exe is self-hosted directly at /downloads/AVA-Web-Setup.exe.
 * AVA-Setup.exe (685.3 MB) and macOS DMG redirect via next.config.mjs to the
 * GitHub Release CDN on Sridhar1997114/agnaa (tag: ava-v2.0). Override via
 * NEXT_PUBLIC_AVA_* env vars on Vercel when migrating to R2 or Blob storage.
 */

export interface AvaInstallerAsset {
  filename: string;
  sizeLabel: string;
  sha256: string;
  url: string;
  available: boolean;
  note?: string;
}

export const AVA_RELEASE_TAG = 'ava-v2.0';
export const AVA_RELEASE_BASE = `https://github.com/Sridhar1997114/ava/releases/download/${AVA_RELEASE_TAG}`;

const macDmgUrl = process.env.NEXT_PUBLIC_AVA_MACOS_DMG_URL?.trim() || '';

export const AVA_RELEASES = {
  version: 'v2.0',
  releaseTag: AVA_RELEASE_TAG,
  upiId: '8826214348@ybl',
  workflowPath: '.github/workflows/build-macos-only.yml',
  windowsWeb: {
    filename: 'AVA-Web-Setup.exe',
    sizeLabel: '14.8 MB',
    sha256: 'AAC7713009DE1D75EC8340ACC4F51980CE1001A6CE1E8E755AC8665D3CEECB89',
    url:
      process.env.NEXT_PUBLIC_AVA_WINDOWS_WEB_URL?.trim() ||
      '/downloads/AVA-Web-Setup.exe',
    available: true,
    note: 'Installs AVA and downloads the local Parakeet AI model automatically during setup.',
  } satisfies AvaInstallerAsset,
  windowsOffline: {
    filename: 'AVA-Setup.exe',
    sizeLabel: '685.3 MB',
    sha256: 'D031AB32E8FBC7CA7DF304673E757CE163478B92719192AA268AFFCC10864183',
    url:
      process.env.NEXT_PUBLIC_AVA_WINDOWS_OFFLINE_URL?.trim() ||
      '/downloads/AVA-Setup.exe',
    available: true,
    note: 'Self-contained offline installer with the local model pre-bundled.',
  } satisfies AvaInstallerAsset,
  macOsLite: {
    filename: 'AVA-v2.0-macOS-Lite.dmg',
    sizeLabel: '17.2 MB · Apple Silicon',
    sha256: '',
    url: macDmgUrl || '/downloads/AVA-v2.0-macOS-Lite.dmg',
    available: true,
    note: 'Apple Silicon .dmg — Hold Option + Command to dictate.',
  } satisfies AvaInstallerAsset,
} as const;
