const fs = require('fs');
const content = fs.readFileSync('./assets/index-BXSkHg-e.js', 'utf8');

// Find all code paths to locate where items are rendered or functions are defined.
// Look for "code-path" followed by a button click handler, e.g., onClick: 
const parts = content.split('code-path');
let results = [];
for (let i = 0; i < parts.length; i++) {
  if (parts[i].includes('onClick')) {
    results.push(parts[i].substring(0, 500));
  }
}
fs.writeFileSync('onClicks.txt', results.join('\n---\n'), 'utf8');
console.log('Saved to onClicks.txt');
