const fs = require('fs');
const path = require('path');
const sharedFooter = require('./shared-footer');

const output = path.join(__dirname, 'dist');
fs.mkdirSync(output, { recursive: true });

function copy(relative) {
  const source = path.join(__dirname, relative);
  const destination = path.join(output, relative);
  if (fs.statSync(source).isDirectory()) {
    fs.mkdirSync(destination, { recursive: true });
    for (const entry of fs.readdirSync(source)) copy(path.join(relative, entry));
  } else if (path.extname(source) === '.html') {
    const html = fs.readFileSync(source, 'utf8');
    const prefix = '../'.repeat(relative.split(path.sep).length - 1);
    fs.writeFileSync(destination, html.includes('<footer') ? html : html.replace('</body>', `${sharedFooter(prefix)}</body>`));
  } else {
    fs.copyFileSync(source, destination);
  }
}

for (const entry of fs.readdirSync(__dirname)) {
  if (['assets', 'index', 'packages'].includes(entry) || /\.(html|css|svg)$/.test(entry) || entry === 'carousel.js') copy(entry);
}
console.log('Built static website in dist/');
