# Century v3.0.0 — 4 December 2026

- Redesigned homepage, lobby and gameplay table; 12 themes and saved appearance preferences.
- Private multiplayer, QR and direct room invitations, compact voice controls and text chat.
- Guest reconnection, move validation and improved bot pacing and rendering efficiency.
- Offline computer gameplay and scorekeeper after successful online caching.
- No paid services, public matchmaking or host migration.

Founder approved Test 6 after computer, multiplayer, reconnect and performance checks. Android PWA installation is deferred; independent final audit, measured FPS and browser rollback verification remain pending. Windows PWA installation was reported working in Test 5.

## Deployment
Back up the actual current production repository (tag v2.1.2 if available). Extract this archive and copy its contents to the Century repository root, preserving icons/ and .github/workflows/. Commit, check CI and Pages deployment, then verify the public URL with two devices. Close old app tabs before reopening. Do not clear site storage.

## Rollback
Restore the actual production backup and publish rollback-sw.js from this release as sw.js at the original URL. Verify returning clients receive the cleanup worker and reload the old version. Keep cleanup worker available. Do not delete localStorage. This procedure has not been browser-tested.
