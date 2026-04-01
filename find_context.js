const fs = require('fs');
const content = fs.readFileSync('./assets/index-BXSkHg-e.js', 'utf8');
const searchStr = 'createContext(';
const idx = content.indexOf(searchStr);
if (idx > -1) {
    console.log(content.substring(idx - 100, idx + 2000));
} else {
    console.log("No createContext");
}
