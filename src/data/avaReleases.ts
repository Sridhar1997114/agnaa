/**
 * Single source of truth for AVA v2 installer downloads.
 *
 * AVA-Web-Setup.exe is self-hosted directly at /downloads/AVA-Web-Setup.exe.
 * All other installers redirect via next.config.mjs to the GitHub Release CDN
 * on Sridhar1997114/ava (tag: ava-v2.0). Override via NEXT_PUBLIC_AVA_* env
 * vars on Vercel when migrating to R2 or Blob storage.
 */

export interface AvaInstallerAsset {
  key: string;
  label: string;
  filename: string;
  sizeLabel: string;
  sha256: string;
  url: string;
  available: boolean;
  note?: string;
}

export const AVA_RELEASE_TAG = 'ava-v2.0';
export const AVA_RELEASE_BASE = `https://github.com/Sridhar1997114/ava/releases/download/${AVA_RELEASE_TAG}`;
export const AVA_RELEASE_PAGE = `https://github.com/Sridhar1997114/ava/releases/tag/${AVA_RELEASE_TAG}`;

export const AVA_RELEASES = {
  version: 'v2.0',
  releaseTag: AVA_RELEASE_TAG,
  upiId: '8826214348@ybl',
  workflowPath: '.github/workflows/build-macos-only.yml',
  windowsWeb: {
    key: 'win-web',
    label: 'Windows Web Setup',
    filename: 'AVA-Web-Setup.exe',
    sizeLabel: '14.8 MB',
    sha256: 'AAC7713009DE1D75EC8340ACC4F51980CE1001A6CE1E8E755AC8665D3CEECB89',
    url:
      process.env.NEXT_PUBLIC_AVA_WINDOWS_WEB_URL?.trim() ||
      '/downloads/AVA-Web-Setup.exe',
    available: true,
    note: 'Windows 10/11 (64-bit) · Downloads local engine during setup.',
  } satisfies AvaInstallerAsset,
  windowsOffline: {
    key: 'win-offline',
    label: 'Windows Full Offline',
    filename: 'AVA-Setup.exe',
    sizeLabel: '685.3 MB',
    sha256: 'D031AB32E8FBC7CA7DF304673E757CE163478B92719192AA268AFFCC10864183',
    url:
      process.env.NEXT_PUBLIC_AVA_WINDOWS_OFFLINE_URL?.trim() ||
      '/downloads/AVA-Setup.exe',
    available: true,
    note: 'Windows 10/11 (64-bit) · Complete offline installer, no internet needed.',
  } satisfies AvaInstallerAsset,
  macOsLite: {
    key: 'mac-arm-lite',
    label: 'macOS Apple Silicon (Lite)',
    filename: 'AVA-v2.0-macOS-Lite.dmg',
    sizeLabel: '17.4 MB',
    sha256: 'D150ECBEAEE7E98FE28A56E5C20858B5E315E529E9444FFE918F76CCD829B302',
    url:
      process.env.NEXT_PUBLIC_AVA_MACOS_DMG_URL?.trim() ||
      '/downloads/AVA-v2.0-macOS-Lite.dmg',
    available: true,
    note: 'M1 / M2 / M3 / M4 Macs · macOS 12+ · Downloads Parakeet AI on first run.',
  } satisfies AvaInstallerAsset,
  macOsOffline: {
    key: 'mac-arm-offline',
    label: 'macOS Apple Silicon (Offline)',
    filename: 'AVA-v2.0-macOS-Offline.dmg',
    sizeLabel: '544.2 MB',
    sha256: '192B5D777B1B099D1278352662A15C765EFFAC8744FDF6B2CEEDDE48D6EE890B',
    url: '/downloads/AVA-v2.0-macOS-Offline.dmg',
    available: true,
    note: 'M1 / M2 / M3 / M4 Macs · macOS 12+ · Pre-bundled Parakeet AI, zero internet.',
  } satisfies AvaInstallerAsset,
  macOsIntelLite: {
    key: 'mac-intel-lite',
    label: 'macOS Intel (Lite)',
    filename: 'AVA-v2.0-macOS-Intel-Lite.dmg',
    sizeLabel: '2.4 MB',
    sha256: '4929152CEF1D7CC74888D346F566DB459F37261485405BE77E748FD26B202469',
    url: '/downloads/AVA-v2.0-macOS-Intel-Lite.dmg',
    available: true,
    note: '2017 MacBook Air & Intel Macs · macOS 12 Monterey+ · Downloads ~60 MB local Whisper EN engine.',
  } satisfies AvaInstallerAsset,
  macOsIntelOffline: {
    key: 'mac-intel-offline',
    label: 'macOS Intel (Offline)',
    filename: 'AVA-v2.0-macOS-Intel-Offline.dmg',
    sizeLabel: '60.5 MB',
    sha256: 'F0380CCE9CCB10794061E4AD05B5DAB820139CBEA4CB704DB449D38C4CD8F511',
    url: '/downloads/AVA-v2.0-macOS-Intel-Offline.dmg',
    available: true,
    note: '2017 MacBook Air & Intel Macs · macOS 12 Monterey+ · Pre-bundled local Whisper EN engine.',
  } satisfies AvaInstallerAsset,
} as const;

export const ALL_AVA_INSTALLERS: readonly AvaInstallerAsset[] = [
  AVA_RELEASES.windowsWeb,
  AVA_RELEASES.windowsOffline,
  AVA_RELEASES.macOsLite,
  AVA_RELEASES.macOsOffline,
  AVA_RELEASES.macOsIntelLite,
  AVA_RELEASES.macOsIntelOffline,
];
