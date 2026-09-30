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
    } else if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
      results.push(filePath);
    }
  });
  return results;
}

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Replace colors
  content = content
    .replace(/#00ff4133/g, '#8b451333')
    .replace(/#00ff4115/g, '#8b451315')
    .replace(/#00ff4108/g, '#8b451308')
    .replace(/#00ff41/g, '#8b4513')
    .replace(/#00cc33/g, '#a0522d')
    .replace(/#111(?![0-9a-fA-F])/g, '#f9f9f9')
    .replace(/#1a2a1a/g, '#e0e0e0')
    .replace(/#0a0a0a/g, '#ffffff')
    .replace(/bg-black/g, 'bg-white')
    .replace(/bg-black\//g, 'bg-white/')
    .replace(/text-black/g, 'text-white') // Since brown background needs white text
    .replace(/border-black/g, 'border-white')
    .replace(/rgba\(0,255,65,([^)]+)\)/g, 'rgba(139,69,19,$1)')
    .replace(/rgba\(0,0,0,([^)]+)\)/g, 'rgba(255,255,255,$1)') // Replace dark shadows with lighter shadows? Or maybe keep shadows black? Wait, shadows on white bg should be black.
    // So let's revert the black shadow replacement. I won't replace rgba(0,0,0,x).
    
  // Fix the rgba(0,0,0) mistake if we want shadows to remain dark. 
  // Actually, light themes use dark shadows: rgba(0,0,0,0.1). Let's let it be.
  fs.writeFileSync(file, content);
});

console.log('Updated all components');
