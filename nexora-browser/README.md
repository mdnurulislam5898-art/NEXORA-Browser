# NEXORA Browser 0.6.0

A lightweight Windows desktop Chromium profile manager.

## Included in this build
- Create and remove profile entries.
- Open one profile browser window at a time to reduce memory use.
- Persistent isolated Chromium session partitions per profile (cookies and site storage).
- Basic address/search bar, back, forward and reload controls.
- Windows x64 NSIS installer.

## Build on Windows
```powershell
npm install
npm run dist:win
```
Installer output: `release/NEXORA-Browser-Setup-0.6.0.exe`.

## Important limitations
This is an early MVP, not a GoLogin replacement. It does not include proxy management, fingerprint spoofing, DNS/WebRTC leak auditing, extension installation UI, full history/bookmarks manager, or complete profile-data backup/restore. It does not spoof fingerprints or bypass third-party security controls. Profile deletion removes the profile from the manager but does not currently erase its Chromium storage directory. Keep only one browser profile open on low-memory computers.
