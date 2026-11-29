# NEXORA Browser

NEXORA is a lightweight Electron + Chromium desktop browser profile manager for legitimate session separation, privacy inspection and QA.

## Current repository status
The GitHub repository has been initialized. The full application source package still needs to be uploaded to the `nexora-browser/` directory before the Windows build can run. The validated source ZIP is available in this ChatGPT conversation as `NEXORA-Browser-v0.5.1-Validated-Source.zip`.

## Planned Windows build
After the source package is uploaded, the GitHub Actions workflow can build a Windows x64 NSIS installer. The resulting setup EXE should be launch-tested on Windows 10/11 before relying on it.

## Safety and limitations
This is an early-stage starter, not a finished GoLogin replacement. Fingerprint inspection is read-only; it does not spoof fingerprints or bypass third-party security systems. DNS leak checks are not authoritative resolver audits. On a 4 GB RAM computer, keep only one browser profile window open at a time.
