const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const types = {
  '.css': 'text/css', '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff2': 'font/woff2'
};

const sharedFooter = require('./shared-footer');

http.createServer((req, res) => {
  const requested = req.url === '/' ? 'index.html' : decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '');
  let file = path.resolve(root, requested);
  if (file.startsWith(root) && fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    file = path.join(file, 'index.html');
  }
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); res.end('Not found'); return;
  }
  const extension = path.extname(file).toLowerCase();
  const immutableAsset = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.svg', '.ico', '.woff2'].includes(extension);
  const cacheControl = immutableAsset ? 'public, max-age=31536000, immutable' : extension === '.html' ? 'no-cache' : 'public, max-age=3600';
  if (extension === '.html') {
    fs.readFile(file, 'utf8', (error, html) => {
      if (error) { res.writeHead(500); res.end('Unable to load page'); return; }
      const withFooter = html.includes('<footer') ? html : html.replace('</body>', `${sharedFooter(requested.includes('/') ? '../' : '')}</body>`);
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': cacheControl });
      res.end(withFooter);
    });
    return;
  }
  res.writeHead(200, {
    'Content-Type': `${types[extension] || 'application/octet-stream'}${extension === '.css' || extension === '.html' || extension === '.js' ? '; charset=utf-8' : ''}`,
    'Cache-Control': cacheControl
  });
  fs.createReadStream(file).pipe(res);
}).listen(4173, '127.0.0.1', () => console.log('OneHRM running at http://127.0.0.1:4173'));
