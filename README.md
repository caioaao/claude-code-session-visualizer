# Claude Code Session Visualizer

A quick-and-dirty web UI to browse and visualize Claude Code session JSONL files.

**Disclaimer: This was 100% vibe-coded.** No tests, no types, no architecture. Just vibes.

![](demo.png)

## Run

```bash
npm install
npm start
# Open http://localhost:3000
```

## Features

- Browse all projects in `~/.claude/projects/`
- View sessions with chat-style UI
- Collapsible blocks for:
  - Thinking (gray)
  - Tool calls (blue)
  - Tool results (green)
- Token usage and model info

## License

Do whatever you want with it.
