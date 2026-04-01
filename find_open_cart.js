const fs = require('fs');
const content = fs.readFileSync('./assets/index-BXSkHg-e.js', 'utf8');

// Find occurrences of p(!0) or p(true) or similar setters that open the cart
const idx1 = content.indexOf('p(!0)');
if (idx1 >= 0) {
  console.log("p(!0) matches:\n" + content.substring(Math.max(0, idx1 - 500), idx1 + 200));
} else {
  console.log("p(!0) not found.");
}
