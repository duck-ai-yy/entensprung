// Checks the word list, then writes one self-contained file: dist/Entensprung.html
import fs from 'node:fs';
const read = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
const win = {}; new Function('window', read('words.js'))(win);
const seen = new Set(), count = {};
for (const [lv, text] of Object.entries(win.PACK.WORDS)) for (const l of text.trim().split('\n')) {
  const p = l.split('|');
  if (p.length < 4 || p.some(x => !x) || !win.PACK.ARTICLES.includes(p[0]) || (p[4] && !win.PACK.NOTES[p[4]])) throw Error('Bad line: ' + l);
  if (seen.has(p[1])) throw Error('Duplicate: ' + p[1]);
  seen.add(p[1]); count[lv] = (count[lv] || 0) + 1;
}
const html = read('index.html').replace(/<!--pwa-->.*<!--\/pwa-->/s, '')
  .replace(/<script src="(.+?)"><\/script>/g, (_, f) => '<script>\n' + read(f) + '</script>');
fs.mkdirSync(new URL('dist', import.meta.url), {recursive: true});
fs.writeFileSync(new URL('dist/Entensprung.html', import.meta.url), html);
console.log('Words', count, '· dist/Entensprung.html', html.length, 'bytes');
