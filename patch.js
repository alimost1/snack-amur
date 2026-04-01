const fs = require('fs');
const file = './assets/index-BXSkHg-e.js';
const content = fs.readFileSync(file, 'utf8');

const target = `y.jsx(_S,{"code-path":"src/App.tsx:47:9",children:y.jsxs(OS,{"code-path":"src/App.tsx:48:11",className:"text-white flex items-center gap-2",children:[y.jsx(po,{"code-path":"src/App.tsx:49:13",className:"w-5 h-5 text-orange-400"}),"Mon Panier"]})})`;
const replacement = `y.jsx(_S,{"code-path":"src/App.tsx:47:9",children:y.jsxs("div",{className:"flex items-center justify-between w-full pr-8",children:[y.jsxs(OS,{"code-path":"src/App.tsx:48:11",className:"text-white flex items-center gap-2",children:[y.jsx(po,{"code-path":"src/App.tsx:49:13",className:"w-5 h-5 text-orange-400"}),"Mon Panier"]}),y.jsx("button",{onClick:()=>p(!1),className:"px-3 py-1 bg-gray-800 text-sm hover:bg-gray-700 text-white rounded cursor-pointer border border-gray-600",children:"Retour"})]})})`;

if (content.includes(target)) {
  fs.writeFileSync(file, content.replace(target, replacement), 'utf8');
  console.log('Success: Replaced target in bundle');
} else {
  console.log('Error: Target not found in the bundle.');
}
