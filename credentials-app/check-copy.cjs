const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'dist/text.js'), 'utf8'), context);
const copy = context.window.APP_TEXT;
const source = fs.readFileSync(path.join(__dirname, 'dist/app.js'), 'utf8') + fs.readFileSync(path.join(__dirname, 'dist/index.html'), 'utf8');
const references = new Set([
  ...[...source.matchAll(/data-text="(\w+)"/g)].map(match => match[1]),
  ...[...source.matchAll(/window\.APP_TEXT\.(\w+)/g)].map(match => match[1])
]);
const missing = [...references].filter(key => typeof copy[key] !== 'string');
if (missing.length) throw new Error('Missing text keys: ' + missing.join(', '));
console.log(`Validated ${references.size} text references; ${Object.keys(copy).length} editable text entries. No text values displayed.`);
