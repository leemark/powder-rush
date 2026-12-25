import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { extname } from 'node:path';
const root = fileURLToPath(new URL('../dist/site/', import.meta.url));
const mime = { '.html':'text/html; charset=utf-8', '.txt':'text/plain', '.webp':'image/webp', '.svg':'image/svg+xml', '.css':'text/css', '.js':'text/javascript', '.woff2':'font/woff2', '.mp3':'audio/mpeg' };
export const site = createServer(async (req,res) => {
  try {
    if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405).end(); return; }
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/powder-rush') { res.writeHead(301, { Location:'/powder-rush/' }).end(); return; }
    const file = url.pathname.replace(/^\/(?:powder-rush\/)?/, '') || 'index.html';
    if (!/^(?:media\/)?[\w.-]+$/.test(file) || !Object.hasOwn(mime,extname(file))) throw Error('invalid file');
    const data = await readFile(root + file);
    res.writeHead(200, { 'Content-Type': mime[extname(file)], 'Cache-Control':'no-cache', 'Content-Length':data.length });
    res.end(req.method === 'HEAD' ? null : data);
  } catch { res.writeHead(404).end('Not found'); }
});

if (fileURLToPath(import.meta.url) === process.argv[1]) {
  const port = Number(process.env.PORT || process.argv[2] || 3000);
  site.listen(port,'0.0.0.0',()=>console.log('Powder Rush running on port ' + site.address().port));
}
