const fs = require('fs');
const content = fs.readFileSync('./assets/index-BXSkHg-e.js', 'utf8');

// The footer mentions pl.name and pl.whatsappNumber
// Let's search for pl={
const searchStr = 'pl={';
const idx = content.indexOf(searchStr);
if (idx > -1) {
    console.log("Found pl definition:\n" + content.substring(idx, idx + 1000));
} else {
    // maybe it's const pl = {
    const searchStr2 = 'const pl={';
    const idx2 = content.indexOf(searchStr2);
    if (idx2 > -1) {
        console.log("Found const pl definition:\n" + content.substring(idx2, idx2 + 1000));
    } else {
       // Search for whatsappNumber:
       const searchStr3 = 'whatsappNumber:';
       const idx3 = content.indexOf(searchStr3);
       if (idx3 > -1) {
           console.log("Found whatsappNumber property:\n" + content.substring(idx3 - 100, idx3 + 500));
       } else {
           console.log("Could not find pl definition or whatsappNumber");
       }
    }
}
