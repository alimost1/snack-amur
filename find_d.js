const fs = require('fs');
const content = fs.readFileSync('./assets/index-BXSkHg-e.js', 'utf8');
const searchStr = 'addItem:d,';
const idx = content.indexOf(searchStr);
if (idx > -1) {
    // Show backwards context to find function d definition
    console.log(content.substring(idx - 1500, idx + 500));
} else {
    console.log("No addItem:d");
}
