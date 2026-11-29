# NEXORA Browser

Windows x64 desktop browser profile manager built with Electron and Chromium.

## Source package
The application source is in the `nexora-browser/` directory. See `nexora-browser/README.md` for features, setup, and known limitations.

## Build
A GitHub Actions workflow builds a Windows x64 NSIS installer when the application source is pushed to `main`. The installer is published as the workflow artifact named `NEXORA-Browser-Windows-x64`.

## Status
This is an early-stage starter, not a finished GoLogin replacement. Fingerprint inspection is read-only; it does not spoof fingerprints or bypass third-party security systems. The installer must be launch-tested on Windows before production use.
