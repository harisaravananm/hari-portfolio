try {
  const sharp = require('sharp');
  console.log('Successfully loaded sharp from local node_modules!');
  console.log('Sharp version:', sharp.versions);
} catch (e) {
  console.log('Error loading sharp:', e.message);
}
