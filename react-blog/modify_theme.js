const fs = require('fs');

const globalsPath = 'src/app/globals.css';
let css = fs.readFileSync(globalsPath, 'utf8');

// Replace CSS Variables
css = css.replace(
/--neon: #4ade80;/g,
`--neon: #8b4513;`
).replace(
/--neon-dim: #22c55e;/g,
`--neon-dim: #a0522d;`
).replace(
/--neon-glow: rgba\(74, 222, 128, 0\.25\);/g,
`--neon-glow: rgba(139, 69, 19, 0.25);`
).replace(
/--bg: #0d1110;/g,
`--bg: #ffffff;`
).replace(
/--bg-alt: #080a09;/g,
`--bg-alt: #f5f5f5;`
).replace(
/--card: #121814;/g,
`--card: #f9f9f9;`
).replace(
/--card-hover: #171d19;/g,
`--card-hover: #f0f0f0;`
).replace(
/--border: #1d2a20;/g,
`--border: #e0e0e0;`
).replace(
/--border-glow: rgba\(74, 222, 128, 0\.15\);/g,
`--border-glow: rgba(139, 69, 19, 0.15);`
).replace(
/--text: #dcfce7;/g,
`--text: #333333;`
).replace(
/--text-muted: #86efac;/g,
`--text-muted: #666666;`
).replace(
/--muted: #248c46;/g,
`--muted: #777777;`
).replace(
/--muted-dim: #1a6f37;/g,
`--muted-dim: #888888;`
).replace(
/--code-bg: #050806;/g,
`--code-bg: #f8f8f8;`
).replace(
/--code-border: rgba\(74, 222, 128, 0\.35\);/g,
`--code-border: rgba(139, 69, 19, 0.35);`
).replace(
/--term-bg: #050605;/g,
`--term-bg: #ffffff;`
).replace(
/--term-title-bg: #0b0f0b;/g,
`--term-title-bg: #f0f0f0;`
).replace(
/--term-border: #1d2a20;/g,
`--term-border: #cccccc;`
).replace(
/--term-text: #86efac;/g,
`--term-text: #333333;`
).replace(
/--term-cmd: #dcfce7;/g,
`--term-cmd: #000000;`
).replace(
/--term-prompt: #4ade80;/g,
`--term-prompt: #8b4513;`
).replace(
/--term-muted: #248c46;/g,
`--term-muted: #666666;`
);

// Scrollbars
css = css.replace(/rgba\(74, 222, 128, 0\.2\)/g, 'rgba(139, 69, 19, 0.2)')
         .replace(/rgba\(74, 222, 128, 0\.45\)/g, 'rgba(139, 69, 19, 0.45)');

// Prose styles
css = css.replace(/color: #e2e8e2;/g, 'color: #333333;')
         .replace(/text-shadow: 0 0 20px rgba\(74, 222, 128, 0\.2\);/g, 'text-shadow: none;')
         .replace(/rgba\(74, 222, 128, 0\.15\)/g, 'rgba(139, 69, 19, 0.15)')
         .replace(/color: #a8c5a8;/g, 'color: #5c3a21;')
         .replace(/color: #8aaa8a;/g, 'color: #7a5230;')
         .replace(/color: #6a8a6a;/g, 'color: #8b4513;')
         .replace(/rgba\(74, 222, 128, 0\.4\)/g, 'rgba(139, 69, 19, 0.4)')
         .replace(/color: #ffd080;/g, 'color: #8b4513;')
         .replace(/rgba\(255, 208, 128, 0\.08\)/g, 'rgba(139, 69, 19, 0.08)')
         .replace(/color: #c5d8c5;/g, 'color: #555555;')
         .replace(/rgba\(74, 222, 128, 0\.5\)/g, 'rgba(139, 69, 19, 0.5)')
         .replace(/rgba\(74, 222, 128, 0\.04\)/g, 'rgba(139, 69, 19, 0.04)')
         .replace(/rgba\(74, 222, 128, 0\.08\)/g, 'rgba(139, 69, 19, 0.08)')
         .replace(/color: #7fffad;/g, 'color: #8b4513;')
         .replace(/rgba\(74, 222, 128, 0\.07\)/g, 'rgba(139, 69, 19, 0.07)')
         .replace(/color: #a8e6b8;/g, 'color: #8b4513;')
         .replace(/rgba\(255, 255, 255, 0\.07\)/g, 'rgba(0, 0, 0, 0.07)')
         .replace(/color: #dce8dc;/g, 'color: #333333;')
         .replace(/rgba\(255, 255, 255, 0\.025\)/g, 'rgba(0, 0, 0, 0.025)')
         .replace(/rgba\(74, 222, 128, 0\.03\)/g, 'rgba(139, 69, 19, 0.03)')
         .replace(/rgba\(74, 222, 128, 0\.12\)/g, 'rgba(139, 69, 19, 0.12)')
         .replace(/rgba\(74, 222, 128, 0\.6\)/g, 'rgba(139, 69, 19, 0.6)')
         .replace(/rgba\(0, 204, 255, 0\.8\)/g, 'rgba(160, 82, 45, 0.8)')
         .replace(/box-shadow: 0 0 12px rgba\(74, 222, 128, 0\.5\)/g, 'box-shadow: 0 0 12px rgba(139, 69, 19, 0.5)')
         .replace(/rgba\(255, 255, 255, 0\.1\)/g, 'rgba(0, 0, 0, 0.1)'); // For any border or backgrounds

fs.writeFileSync(globalsPath, css);
console.log('Updated globals.css');

// Now update Terminal
const termPath = 'src/components/InteractiveTerminal.tsx';
let term = fs.readFileSync(termPath, 'utf8');

term = term.replace(/#00ff41/g, '#8b4513')
           .replace(/#00ffaa/g, '#8b4513')
           .replace(/#00ffff/g, '#a0522d')
           .replace(/#ffff00/g, '#8b4513')
           .replace(/#5599ff/g, '#8b4513')
           .replace(/#ff55ff/g, '#a0522d')
           .replace(/#ff9900/g, '#8b4513')
           .replace(/#86efac/g, '#666666')
           .replace(/#dcfce7/g, '#000000')
           .replace(/#248c46/g, '#777777')
           .replace(/#ffffff/g, '#333333')
           .replace(/#2255cc/g, '#8b4513')
           .replace(/#ff5555/g, '#cc0000')
           .replace(/#88cc88/g, '#5c3a21')
           .replace(/#050505/g, '#ffffff')
           .replace(/#1a2a1a/g, '#cccccc')
           .replace(/0 0 30px rgba\(0,255,65,0\.08\)/g, '0 0 30px rgba(139,69,19,0.08)')
           .replace(/inset 0 0 30px rgba\(0,0,0,0\.4\)/g, 'inset 0 0 30px rgba(0,0,0,0.05)')
           .replace(/#0d0d0d/g, '#f5f5f5')
           .replace(/#4a7c4a/g, '#8b4513')
           .replace(/rgba\(0,255,65,0\.08\)/g, 'rgba(139,69,19,0.08)')
           .replace(/rgba\(0,255,65,0\.55\)/g, 'rgba(139,69,19,0.55)')
           .replace(/#00ff4155/g, '#8b451355')
           .replace(/#000/g, '#e0e0e0');

fs.writeFileSync(termPath, term);
console.log('Updated InteractiveTerminal.tsx');

// Now update FirstVisitLoader
const loaderPath = 'src/components/FirstVisitLoader.tsx';
let loader = fs.readFileSync(loaderPath, 'utf8');

loader = loader.replace(/#00ff41/g, '#8b4513')
               .replace(/#0a0a0a/g, '#ffffff')
               .replace(/rgba\(0,255,65,0\.5\)/g, 'rgba(139,69,19,0.5)')
               .replace(/rgba\(0,255,65,0\.2\)/g, 'rgba(139,69,19,0.2)')
               .replace(/rgba\(0,255,65,0\.4\)/g, 'rgba(139,69,19,0.4)')
               .replace(/#000/g, '#e0e0e0');

fs.writeFileSync(loaderPath, loader);
console.log('Updated FirstVisitLoader.tsx');
