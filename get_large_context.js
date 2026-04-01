const fs = require('fs');
const content = fs.readFileSync('./assets/index-BXSkHg-e.js', 'utf8');
const sub = 'onClick:()=>o({name:v.name,price:v.price,category:d.name})';
const idx = content.indexOf(sub);
if (idx > -1) {
    const start = Math.max(0, idx - 5000);
    const end = Math.min(content.length, idx + 5000);
    fs.writeFileSync('context_large.js', content.substring(start, end), 'utf8');
    console.log("Success: Context written to context_large.js");
} else {
    console.log("Not found sub.");
}
