const fs = require('fs');
const content = fs.readFileSync('./assets/index-BXSkHg-e.js', 'utf8');
const searchStr = 'function tv';
const idx = content.indexOf(searchStr);
if (idx > -1) {
    console.log(content.substring(idx, idx + 5000));
} else {
    const searchStr2 = 'tv=function';
    const idx2 = content.indexOf(searchStr2);
     if (idx2 > -1) {
        console.log(content.substring(idx2, idx2 + 5000));
    } else {
        console.log("Could not find tv definition");
        // Maybe it's defined as a variable like var tv=(...)=>
        const searchStr3 = 'tv=(';
        const idx3 = content.indexOf(searchStr3);
        if (idx3 > -1) {
             console.log(content.substring(idx3, idx3 + 5000));
        }
    }
}
