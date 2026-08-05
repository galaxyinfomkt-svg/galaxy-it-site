// Audit brand color coverage across all buckets (main pages / blog / cities / other)
const fs = require('fs');
const path = require('path');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, e.name);
    if (e.isDirectory() && !['node_modules', '.git', '.vercel', 'images', 'memory', 'scripts', 'api'].includes(e.name)) walk(fp, out);
    else if (e.isFile() && e.name.endsWith('.html')) out.push(fp);
  }
  return out;
}

const root = path.join(__dirname, '..');
const files = walk(root);
const buckets = {
  main:   { count: 0, navy: 0, gold: 0, green: 0, indigo: 0 },
  blog:   { count: 0, navy: 0, gold: 0, green: 0, indigo: 0 },
  cities: { count: 0, navy: 0, gold: 0, green: 0, indigo: 0 },
  other:  { count: 0, navy: 0, gold: 0, green: 0, indigo: 0 }
};

for (const f of files) {
  const rel = path.relative(root, f).replace(/\\/g, '/');
  let bucket = 'other';
  if (rel.startsWith('cities/')) bucket = 'cities';
  else if (rel.startsWith('blog/')) bucket = 'blog';
  else if (!rel.includes('/')) bucket = 'main';
  const b = buckets[bucket];
  const h = fs.readFileSync(f, 'utf8');
  b.count++;
  b.navy   += (h.match(/#1a237e/gi) || []).length;
  b.gold   += (h.match(/#ffd700/gi) || []).length;
  b.green  += (h.match(/#16a34a/gi) || []).length;
  b.indigo += (h.match(/#3b4bb8/gi) || []).length;
}

console.log('Bucket    Files   Navy(#1a237e)  Gold(#ffd700)  Green(#16a34a)  Indigo(#3b4bb8)');
console.log('------    -----   -------------  -------------  --------------  ---------------');
for (const [k, b] of Object.entries(buckets)) {
  console.log(
    k.padEnd(9),
    String(b.count).padStart(5),
    '  ', String(b.navy).padStart(12),
    '   ', String(b.gold).padStart(12),
    '   ', String(b.green).padStart(13),
    '   ', String(b.indigo).padStart(14)
  );
}
