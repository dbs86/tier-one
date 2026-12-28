# TIER ONE

Standalone mobile training app based on the dbs86/training 6.4.0 programme. The Selection cycle runs from 28 December 2026 for 52 weeks. Each week contains Vanguard, Atlas, Breach, Recon and Strike. Training prescriptions and internal programme identifiers are preserved.

## Use

Serve the repository root over HTTPS. For GitHub Pages choose main and / (root). In iPhone Safari open https://dbs86.github.io/tier-one/ and add it to the Home Screen before beginning a profile. Check offline readiness in Settings. Choose Airfield, Desert, Woodland or Arctic in Environments.

## Data

Workouts, restore points, photos and settings are stored locally under separate names. No automatic migration or sync. Export a backup in Settings before changing devices or removing the app. Keep exports and original photographs out of this public repository. GitHub Pages projects on the same hostname share a browser security origin. Separate keys prevent accidental overlap but do not isolate scripts from other projects on that hostname.

Local Overwatch commands need no API key. See [Overwatch](OVERWATCH.md) for optional chat setup. Spotify requires a registered redirect for this app URL. Apple Health uses manual or Shortcuts import.

## Development

Run python3 -m http.server 8000 from this folder. Open http://localhost:8000/. Update the version and build in index.html and version.json together with the cache name in sw.js for new releases. Keep the shell list in sw.js in sync with runtime assets.
