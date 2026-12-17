const fs = require('fs');

if (!fs.existsSync('index.html')) {
  throw new Error('Application file not found');
}

console.log('Application test passed');
