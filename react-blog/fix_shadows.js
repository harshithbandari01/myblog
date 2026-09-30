const fs = require('fs');
const path = require('path');

const files = [
  'src/components/HomeClient.tsx',
  'src/components/TerminalWidget.tsx',
  'src/components/CustomCursor.tsx',
  'src/components/IntroAnimation.tsx',
  'src/components/InteractiveTerminal.tsx',
  'src/components/MatrixRain.tsx'
];

files.forEach(f => {
  const p = path.join(__dirname, f);
  if (fs.existsSync(p)) {
    let content = fs.readFileSync(p, 'utf8');
    // Change white shadows/gradients to black or brown where appropriate
    content = content
      .replace(/rgba\(255,255,255,0\.4\)/g, 'rgba(0,0,0,0.15)')
      .replace(/rgba\(255,255,255,0\.1\)/g, 'rgba(0,0,0,0.05)')
      .replace(/rgba\(255,255,255,0\.55\)/g, 'rgba(0,0,0,0.55)')
      .replace(/rgba\(255,255,255,0\.06\)/g, 'rgba(0,0,0,0.06)')
      .replace(/rgba\(255,255,255,0\.3\)/g, 'rgba(0,0,0,0.3)')
      .replace(/rgba\(255,255,255,0\.05\)/g, 'rgba(255,255,255,0.05)') // Wait, in Canvas fillStyle, white is correct for clearing screen over white!
      .replace(/rgba\(255,255,255,0\.04\)/g, 'rgba(255,255,255,0.04)'); // Same here, clearing over white.
    fs.writeFileSync(p, content);
  }
});
console.log('Fixed shadows');
