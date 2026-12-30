import fs from 'node:fs';

const html = fs.readFileSync('dist/index.html', 'utf8');
const page = html
  .replaceAll('"./assets/', '"/assets/')
  .replace('</head>', '  <link rel="canonical" href="https://forkmaestro.com/eclipse-legends/" />\n  </head>');
fs.mkdirSync('dist/eclipse-legends', { recursive: true });
fs.writeFileSync('dist/eclipse-legends/index.html', page.replace('\\n', '\n'));

fs.mkdirSync('dist/reel-squad', { recursive: true });
fs.writeFileSync('dist/reel-squad/index.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Eclipse Legends | ForkMaestro</title><link rel="canonical" href="https://forkmaestro.com/eclipse-legends/"><meta http-equiv="refresh" content="0;url=/eclipse-legends/"><script>location.replace("/eclipse-legends/" + location.search + location.hash);</script></head><body><a href="/eclipse-legends/">Eclipse Legends</a></body></html>');
