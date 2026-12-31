import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir, copyFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const read = file => readFile(file, 'utf8');
const dest = 'dist/site';
await mkdir(dest + '/media', { recursive: true });
const fonts = {
  'anton.woff2': 'anton:400-normal',
  'barlow-bold.woff2': 'barlow:700-normal',
  'condensed.woff2': 'barlow-condensed:800-italic',
  'condensed-heavy.woff2': 'barlow-condensed:900-italic',
  'condensed-bold.woff2': 'barlow-condensed:700-normal',
};
const links = Object.fromEntries((await readdir('assets')).filter(f => !f.startsWith('.')).map(f => [f,'assets/'+f]));
for (const [name, meta] of Object.entries(fonts)) {
  const [font, spec] = meta.split(':');
  links[name] = 'node_modules/@fontsource/' + font + '/files/' + font + '-latin-' + spec + '.woff2';
}
const uris = {};
const mime = { webp:'image/webp', woff2:'font/woff2', mp3:'audio/mpeg', svg:'image/svg+xml' };
for (const [name,path] of Object.entries(links)) {
  await copyFile(path, dest + '/media/' + name);
  uris[name] = 'data:' + mime[name.split('.').at(-1)] + ';base64,' + (await readFile(path)).toString('base64');
}
const licenses = (await Promise.all(['three','@fontsource/anton','@fontsource/barlow','@fontsource/barlow-condensed']
  .map(async module => module + '\n\n' + await read('node_modules/' + module + '/LICENSE')))).join('\n\n');
// The first frame has no dependencies. It paints even while the browser
// is still waiting for the game stylesheet, fonts, artwork and bundle.
const liftStyle = await read('src/lift.css');
const lift = await read('src/lift.html');
const template = (await read('src/index.html'))
  .replace('<!-- lift styles -->', () => '<style>' + liftStyle + '</style>')
  .replace('<!-- lift -->', () => lift);
const css = await read('src/style.css');
const {outputFiles} = await build({
  entryPoints:['src/main.js'],target:'es2020',format:'iife',bundle:true,minify:true,write:false,legalComments:'eof'
});
const js = outputFiles[0].text;
const replaceMedia = (s,inline) => s.replace(/media\/([a-z0-9.-]+\.(?:woff2|webp|mp3|svg))/ig, (url,key) => {
  if (!uris[key]) throw Error('No such asset: ' + key);
  return inline?uris[key]:url+'?v='+revision(uris[key]);
});
const revision = data => createHash('sha256').update(data).digest('hex').slice(0,10);
const siteCSS = replaceMedia(css,false);
const dynamicMedia = Object.fromEntries(Object.entries(uris).filter(([k])=>/^(peak|aurora|sunset|clouds|halfpipe|pipe-city|mega-park|whiteout|moonwood|afterglow|icefalls|caldera|glaze|magma|cliff|pines|rocks|snow|shell|surfaces|crowd|first-chair)\./.test(k)));
const urls=Object.fromEntries(Object.entries(dynamicMedia).map(([k,v])=>[k,'media/'+k+'?v='+revision(v)]));
function emitHTML(inline) {
  const styleURL = './style.css?v=' + revision(siteCSS);
  const gameURL = './game.js?v=' + revision(js);
  // In WebKit a font preload or a high-priority stylesheet can suppress
  // the first paint. Fetch the CSS early and let it request its fonts.
  const preload = inline ? '' : `<link rel="preload" as="style" href="${styleURL}">
  <link rel="preload" as="script" href="${gameURL}" fetchpriority="high">`;
  const style = inline ? '<style>' + replaceMedia(css,true) + '</style>' :
    `<link id="skin" rel="stylesheet" media="print" href="${styleURL}">`;
  const game = inline ?
    '<script>window.embeddedMedia=' + JSON.stringify(dynamicMedia) + ';<\/script><script>' + js.replaceAll('</script','<\\/script') + '</script>' :
    '<script>window.embeddedMedia=' + JSON.stringify(urls) + ';</script><script defer src="'+gameURL+'"></script>';
  const page = replaceMedia(template,inline);
  return page.replace('<!-- preload -->', () => preload)
    .replace('<!-- styles -->', () => style)
    .replace('<!-- game -->', () => game)
    .replace('</body>', () => (inline ? '<!--\n'+ licenses.replaceAll('--','—') + '\n-->\n' : '') + '</body>');
}
await Promise.all([
  writeFile(dest + '/index.html',emitHTML(false)),
  writeFile(dest + '/.nojekyll',''),
  writeFile(dest + '/licenses.txt',licenses),
  writeFile(dest + '/style.css',siteCSS),
  writeFile(dest + '/game.js',js),
  writeFile('dist/Powder-Rush.html',emitHTML(true))
]);
console.log('Built GitHub Pages site and standalone HTML.');
