const fs = require('fs');
const content = fs.readFileSync('./assets/index-BXSkHg-e.js', 'utf8');
const searchStr = 'function WS';
const idx = content.indexOf(searchStr);
if (idx > -1) {
    console.log(content.substring(idx, idx + 5000));
} else {
    // try var WS= or const WS=
    const searchStr2 = 'WS=function';
    const idx2 = content.indexOf(searchStr2);
     if (idx2 > -1) {
        console.log(content.substring(idx2, idx2 + 5000));
    } else {
        console.log("Could not find WS definition");
    }
}
