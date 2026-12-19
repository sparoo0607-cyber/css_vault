import JSZip from 'jszip';

export interface BuildPreviewOptions {
  html: string;
  css: string;
  js?: string;
  previewBg?: string;
  customVars?: Record<string, string>;
  compact?: boolean;
  fullBleed?: boolean;
}

export function buildSrcDoc({
  html,
  css,
  js = '',
  previewBg = '#FFFFFF',
  customVars = {},
  compact = false,
  fullBleed = false,
}: BuildPreviewOptions): string {
  const varEntries = Object.entries(customVars)
    .map(([k, v]) => `${k}: ${v};`)
    .join('\n  ');

  const rootVars = varEntries ? `:root {\n  ${varEntries}\n}` : '';

  const baseStyles = fullBleed
    ? `
      *, *::before, *::after { box-sizing: border-box; }
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        min-height: 100%;
        font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        background: ${previewBg};
        color: #151515;
        overflow-x: hidden;
      }
    `
    : `
      *, *::before, *::after { box-sizing: border-box; }
      html, body {
        margin: 0;
        padding: ${compact ? '12px' : '24px'};
        width: 100%;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        background: ${previewBg};
        color: #151515;
        overflow: ${compact ? 'hidden' : 'auto'};
      }
      .cv-stage {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `;

  const wrappedHtml = fullBleed ? html : `<div class="cv-stage">${html}</div>`;

  const safeJs = js.trim()
    ? `<script>
      try {
        ${js}
      } catch (err) {
        console.error('CSS Vault preview script error:', err);
      }
    </script>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
  <style>
    ${baseStyles}
    ${rootVars}
    ${css}
  </style>
</head>
<body>
  ${wrappedHtml}
  ${safeJs}
</body>
</html>`;
}

export function buildStandaloneHtml(title: string, html: string, css: string, js = ''): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} — CSS VAULT</title>
  <style>
*, *::before, *::after {
  box-sizing: border-box;
}
body {
  margin: 0;
  min-height: 100vh;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
${css}
  </style>
</head>
<body>
${html}
${js.trim() ? `<script>\n${js}\n</script>` : ''}
</body>
</html>`;
}

export function buildCombinedCode(html: string, css: string, js = ''): string {
  const parts = [
    `<!-- HTML -->\n${html.trim()}`,
    `<!-- CSS -->\n<style>\n${css.trim()}\n</style>`,
  ];
  if (js.trim()) {
    parts.push(`<!-- JavaScript -->\n<script>\n${js.trim()}\n</script>`);
  }
  return parts.join('\n\n');
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  }
}

export function downloadTextFile(filename: string, content: string, mime = 'text/html') {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function downloadProjectZip(
  projectName: string,
  html: string,
  css: string,
  js = ''
) {
  const zip = new JSZip();
  const slug = projectName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'css-vault-project';

  const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(projectName)}</title>
  <link rel="stylesheet" href="./styles.css" />
</head>
<body>
${html}
${js.trim() ? '  <script src="./script.js"></script>' : ''}
</body>
</html>
`;

  zip.file('index.html', indexHtml);
  zip.file('styles.css', css);
  if (js.trim()) {
    zip.file('script.js', js);
  }
  zip.file(
    'README.md',
    `# ${projectName}\n\nExported from **CSS VAULT**.\n\nOpen \`index.html\` directly in any browser or serve the folder locally.\n`
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slug}.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function formatHtmlCode(html: string): string {
  const tokens = html
    .replace(/>\s+</g, '><')
    .trim()
    .split(/(?=<)|(?<=>)/g)
    .filter((t) => t.trim().length > 0);

  let indent = 0;
  const voidTags = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'source', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon']);
  const lines: string[] = [];

  for (const token of tokens) {
    if (token.startsWith('</')) {
      indent = Math.max(0, indent - 1);
      lines.push(`${'  '.repeat(indent)}${token.trim()}`);
    } else if (token.startsWith('<')) {
      const tagMatch = token.match(/^<([a-zA-Z0-9-]+)/);
      const tagName = tagMatch ? tagMatch[1].toLowerCase() : '';
      const selfClosing = token.endsWith('/>') || voidTags.has(tagName) || token.startsWith('<!');
      lines.push(`${'  '.repeat(indent)}${token.trim()}`);
      if (!selfClosing) {
        indent += 1;
      }
    } else {
      lines.push(`${'  '.repeat(indent)}${token.trim()}`);
    }
  }
  return lines.join('\n');
}

export function formatCssCode(css: string): string {
  return css
    .replace(/\s*{\s*/g, ' {\n  ')
    .replace(/;\s*/g, ';\n  ')
    .replace(/\s*}\s*/g, '\n}\n\n')
    .replace(/\n  \n}/g, '\n}')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function formatJsCode(js: string): string {
  const lines = js
    .split('\n')
    .map((l) => l.trimEnd())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return lines;
}
