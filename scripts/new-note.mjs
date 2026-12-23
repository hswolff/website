// Usage: pnpm new-note "Your note" [https://link.example/ "Link title"]
import { existsSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { slug } from 'github-slugger';

const [text, url, title] = process.argv.slice(2);

if (!text || (url && !title)) {
  console.error(
    'Usage: pnpm new-note "Your note" [https://link.example/ "Link title"]'
  );
  process.exit(1);
}

const date = new Date().toISOString();
const words = slug(text).split('-').filter(Boolean).slice(0, 6).join('-');
const file = path.join(
  import.meta.dirname,
  '../src/content/notes',
  `${date.slice(0, 10)}-${words || 'note'}.md`
);

if (existsSync(file)) {
  console.error(`${path.relative('.', file)} already exists.`);
  process.exit(1);
}

// JSON strings are valid YAML, so this quotes titles safely
const link = url
  ? `link:\n  title: ${JSON.stringify(title)}\n  url: ${JSON.stringify(url)}\n`
  : '';

writeFileSync(file, `---\ndate: ${date}\n${link}---\n\n${text}\n`);
console.log(`Created ${path.relative('.', file)}`);
