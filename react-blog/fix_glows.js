const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(filePath));
    } else if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.css') || filePath.endsWith('.js')) {
      results.push(filePath);
    }
  });
  return results;
}

const files = walk('./src').concat(['tailwind.config.js']);

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Remove shadows that are colored with brown / neon
  content = content
    // Replace colored shadows with standard dark shadows for depth, or remove them
    .replace(/shadow-\[0_0_[0-9]+px_rgba\([^)]+\)\]/g, 'shadow-md') // Replace specific colored shadows with standard shadow-md
    .replace(/shadow-\[0_0_[0-9]+px_#[a-fA-F0-9]+\]/g, 'shadow-md') // Replace HEX glow with standard shadow
    .replace(/hover:shadow-\[0_0_[0-9]+px_rgba\([^)]+\)\]/g, 'hover:shadow-lg')
    .replace(/hover:shadow-\[0_0_[0-9]+px_var\([^)]+\)\]/g, 'hover:shadow-lg')
    .replace(/hover:drop-shadow-\[0_0_[0-9]+px_#[a-fA-F0-9]+\]/g, '') // Remove text glows
    .replace(/hover:drop-shadow-\[0_0_[0-9]+px_var\([^)]+\)\]/g, '') // Remove text glows
    .replace(/group-hover:drop-shadow-\[0_0_[0-9]+px_var\([^)]+\)\]/g, '')
    .replace(/shadow-\[0_0_[0-9]+px_var\([^)]+\)\]/g, 'shadow-sm')
    // Remove text shadows from globals.css
    .replace(/text-shadow:\s*0 0 [0-9]+px var\(--neon\);/g, 'text-shadow: none;')
    .replace(/text-shadow:\s*0 0 [0-9]+px rgba\([^)]+\);/g, 'text-shadow: none;')
    .replace(/text-shadow\s+0\.2s,/g, '')
    // Replace specific box-shadows in globals.css
    .replace(/box-shadow:\s*0 0 [0-9]+px var\(--neon-glow\),\s*inset 0 0 [0-9]+px rgba\(0, 0, 0, 0\.1\);/g, 'box-shadow: none;')
    .replace(/box-shadow:\s*0 0 [0-9]+px rgba\([^)]+\);/g, 'box-shadow: none;')
    .replace(/box-shadow:\s*0 0 [0-9]+px rgba\([^)]+\),\s*inset 0 0 [0-9]+px rgba\([^)]+\);/g, 'box-shadow: none;');

  fs.writeFileSync(file, content);
});

console.log('Removed glow effects');
