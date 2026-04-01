const fs = require('fs');
const file = './assets/index-BXSkHg-e.js';
const content = fs.readFileSync(file, 'utf8');

const target = `d=g.useCallback(E=>{o(_=>{const B=_.find(Q=>Q.name===E.name&&Q.category===E.category);return B?_.map(Q=>Q.id===B.id?{...Q,quantity:Q.quantity+1}:Q):[..._,{...E,id:\`\${Date.now()}-\${Math.random()}\`,quantity:1}]}),f(!0)},[])`;
const replacement = `d=g.useCallback(E=>{o(_=>{const B=_.find(Q=>Q.name===E.name&&Q.category===E.category);return B?_.map(Q=>Q.id===B.id?{...Q,quantity:Q.quantity+1}:Q):[..._,{...E,id:\`\${Date.now()}-\${Math.random()}\`,quantity:1}]})},[])`;

if (content.includes(target)) {
    fs.writeFileSync(file, content.replace(target, replacement), 'utf8');
    console.log('Success: Replaced target in bundle to disable auto-open cart.');
} else {
    console.log('Error: Target not found in the bundle. Checking for slight variations...');
    // Maybe let's try a more robust match if the above fails
    const regex = /d=g\.useCallback\(E=>\{o\(_=>\{const B=_\.find\(Q=>Q\.name===E\.name&&Q\.category===E\.category\);return B\?_\.map\(Q=>Q\.id===B\.id\?\{\.\.\.Q,quantity:Q\.quantity\+1\}:Q\):\[\.\.\._,\{\.\.\.E,id:`\$\{Date\.now\(\)\}-\$\{Math\.random\(\)\}`,quantity:1\}\]\}\),f\(!0\)\},\[\]\)/;
    if (regex.test(content)) {
        fs.writeFileSync(file, content.replace(regex, replacement), 'utf8');
        console.log('Success: Replaced target using regex.');
    } else {
        console.log('Failed to find target even with regex.');
    }
}
