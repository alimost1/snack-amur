const fs = require('fs');
const content = fs.readFileSync('./assets/index-BXSkHg-e.js', 'utf8');
const searchStr = 'CartProvider';
const idx = content.indexOf(searchStr);
if (idx > -1) {
    console.log(content.substring(idx - 2000, idx + 5000));
} else {
    // try to find where the context is provided
    const searchStr2 = '.Provider';
    const idx2 = content.indexOf(searchStr2);
    if (idx2 > -1) {
         console.log(content.substring(idx2 - 1000, idx2 + 1000));
    } else {
        console.log("Could not find CartProvider or Provider");
    }
}
