const express = require('express');
const fs = require('fs');
const path = require('path');
const os = require('os');

const app = express();
const PORT = 3000;
const CLAUDE_DIR = path.join(os.homedir(), '.claude', 'projects');

app.use(express.static('public'));

// List all projects
app.get('/api/projects', (req, res) => {
  try {
    const projects = fs.readdirSync(CLAUDE_DIR)
      .filter(f => fs.statSync(path.join(CLAUDE_DIR, f)).isDirectory())
      .map(name => ({
        name,
        displayName: name.replace(/-/g, '/').replace(/^\//, '')
      }));
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// List sessions in a project
app.get('/api/sessions/:project', (req, res) => {
  try {
    const projectDir = path.join(CLAUDE_DIR, req.params.project);
    const sessions = fs.readdirSync(projectDir)
      .filter(f => f.endsWith('.jsonl'))
      .map(f => {
        const stats = fs.statSync(path.join(projectDir, f));
        return {
          name: f.replace('.jsonl', ''),
          size: stats.size,
          modified: stats.mtime
        };
      })
      .sort((a, b) => new Date(b.modified) - new Date(a.modified));
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get session data
app.get('/api/session/:project/:session', (req, res) => {
  try {
    const filePath = path.join(CLAUDE_DIR, req.params.project, req.params.session + '.jsonl');
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.trim().split('\n').filter(Boolean);
    const messages = lines.map(line => {
      try {
        return JSON.parse(line);
      } catch {
        return null;
      }
    }).filter(Boolean);
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Claude Code Session Visualizer running at http://localhost:${PORT}`);
});
