const fs = require("fs");
const path = require("path");

const svgDir = path.join(__dirname, "..", "assets", "svg");
const outFile = path.join(__dirname, "..", "preview.html");

const files = fs
  .readdirSync(svgDir)
  .filter((f) => f.toLowerCase().endsWith(".svg"))
  .sort();

let html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Pixis Icons Preview</title>
<style>
  * { box-sizing: border-box; }
  body {
    font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
    background: #0f172a;
    color: #e2e8f0;
    margin: 0;
    padding: 2rem 1rem;
  }
  .container { max-width: 1000px; margin: 0 auto; }
  header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
  }
  h1 {
    font-size: 1.5rem;
    margin: 0;
    color: #38bdf8;
    letter-spacing: -0.025em;
  }
  .count {
    font-size: 0.875rem;
    color: #94a3b8;
    background: #1e293b;
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    border: 1px solid #334155;
  }
  .controls {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  select, input {
    background: #1e293b;
    border: 1px solid #334155;
    color: #e2e8f0;
    padding: 0.5rem 0.75rem;
    border-radius: 0.375rem;
    font-size: 0.875rem;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
    gap: 1.5rem;
  }
  .card {
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 0.5rem;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    transition: border-color 0.2s, transform 0.2s;
  }
  .card:hover {
    border-color: #38bdf8;
    transform: translateY(-2px);
  }
  .preview {
    width: 48px;
    height: 48px;
    filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.15));
  }
  .preview.colored { filter: drop-shadow(0 0 8px rgba(255, 62, 0, 0.4)); }
  .sizes {
    display: flex;
    gap: 0.5rem;
  }
  .size {
    width: 24px;
    height: 24px;
  }
  .name {
    font-size: 0.75rem;
    font-family: ui-monospace, SFMono-Regular, monospace;
    color: #94a3b8;
    word-break: break-all;
    text-align: center;
    line-height: 1.25;
  }
  .empty {
    grid-column: 1 / -1;
    text-align: center;
    color: #64748b;
    padding: 2rem;
  }
  .badge {
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #94a3b8;
    margin-top: 0.25rem;
  }
</style>
</head>
<body>
<div class="container">
  <header>
    <div>
      <h1>🎨 Pixis Icons Preview</h1>
      <div class="count">${files.length} pixel icons</div>
    </div>
    <div class="controls">
      <label for="size" style="font-size:0.75rem;color:#94a3b8;">Size</label>
      <select id="size" onchange="updateSize(this.value)">
        <option value="48">48px</option>
        <option value="64">64px</option>
        <option value="96">96px</option>
        <option value="128">128px</option>
      </select>
      <label for="color" style="font-size:0.75rem;color:#94a3b8;">Color</label>
      <select id="color" onchange="updateColor(this.value)">
        <option value="current">Current color</option>
        <option value="orange">Orange (#ff3e00)</option>
        <option value="cyan">Cyan (#22d3ee)</option>
        <option value="pink">Pink (#f472b6)</option>
        <option value="green">Green (#4ade80)</option>
      </select>
    </div>
  </header>

  <div class="grid" id="grid">
`;

for (const file of files) {
  const name = path.basename(file, ".svg");
  const svg = fs.readFileSync(path.join(svgDir, file), "utf8");
  const dataUri = "data:image/svg+xml;utf8," + encodeURIComponent(svg);

  html += `
    <div class="card" data-name="${name}">
      <img src="${dataUri}" alt="${name}" class="preview" id="preview-${name}" width="48" height="48">
      <div class="name">${name}</div>
      <div class="sizes">
        <img src="${dataUri}" class="size" id="s-${name}-16" width="16" height="16">
        <img src="${dataUri}" class="size" id="s-${name}-24" width="24" height="24">
        <img src="${dataUri}" class="size" id="s-${name}-32" width="32" height="32">
      </div>
      <div class="badge">16×16 grid · crisp edges</div>
    </div>
`;
}

html += `
  </div>

  <script>
    function updateSize(size) {
      document.querySelectorAll('.preview').forEach(img => {
        img.width = size;
        img.height = size;
      });
    }
    function updateColor(color) {
      document.querySelectorAll('.preview').forEach(img => {
        img.className = 'preview ' + (color === 'current' ? '' : 'colored');
        if (color !== 'current') {
          // Simple approach: re-fetch the SVG and replace fill
          const name = img.id.replace('preview-', '');
          const card = img.closest('.card');
          // We'll just toggle a CSS class that overrides via inline style on parent
        }
      });
      // Apply color overlay via CSS filter is complex, so we just toggle class for demo
      document.querySelectorAll('.preview').forEach(img => {
        if (color === 'current') {
          img.style.filter = 'drop-shadow(0 0 6px rgba(56, 189, 248, 0.15))';
        } else {
          const map = { orange: '#ff3e00', cyan: '#22d3ee', pink: '#f472b6', green: '#4ade80' };
          img.style.filter = 'drop-shadow(0 0 8px ' + map[color] + '80' + ')';
        }
      });
    }
  </script>
</div>
</body>
</html>`;

fs.writeFileSync(outFile, html);
console.log(`✓ Preview generated: ${outFile} (${files.length} icons)`);
