const fs = require('fs');
const file = './assets/index-BXSkHg-e.js';
const content = fs.readFileSync(file, 'utf8');

const target = 'pl={name:"Snack Amur",whatsappNumber:"+212641390881",deliveryNumber:"+212696964961"}';
const replacement = 'pl={name:"Snack Amur",whatsappNumber:"+212696964961",deliveryNumber:"+212696964961"}';

if (content.includes(target)) {
  fs.writeFileSync(file, content.replace(target, replacement), 'utf8');
  console.log('Success: Replaced phone numbers in bundle.');
} else {
  console.log('Error: Target not found. ⚠️ Still looking.');
  // Try regex if direct match fails due to minification nuances
  const regex = /pl\s*=\s*\{name\s*:\s*"Snack Amur"\s*,\s*whatsappNumber\s*:\s*"\+212641390881"\s*,\s*deliveryNumber\s*:\s*"\+212696964961"/;
  if (regex.test(content)) {
     fs.writeFileSync(file, content.replace(regex, replacement.replace('}', '')), 'utf8');
     console.log('Success: Replaced using regex.');
  } else {
     console.log('Failed to find pl configuration.');
  }
}
