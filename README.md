# Century 2.0 release candidate
Upload index.html, scorekeeper.html and privacy.html to the root of your GitHub Pages repository. No build required. PeerJS requires internet. Run `node test-engine.cjs` for 1,000 fresh engine simulations (Node 22). Results in test-results.json.

Implemented: 2–10 players, deck selection, original rules, NIL initial discard, bot difficulty, host controls, random starter, secure shuffle, turn countdown, themes, backs, fullscreen, avatars, match history and achievements, tournament points and cumulative-score tie breaker, rematch and disconnected-player bots.

Limitations: automatic host migration and QR joining are not implemented. Host can inspect or manipulate authoritative game state. Browser rendering and real network sessions have not been verified. Tests use 50-point elimination and alternating decks, not every host configuration. History is local, limited to 500 matches. Older records lack SHOW statistics. Timer uses local clock. Equal tournament scores after tie breaker share championship. No claim of formal legal compliance.
