// Builds the static pages: node build.mjs
import { writeFileSync } from 'node:fs';
import { layout } from './src/layout.mjs';
import home from './src/pages/home.mjs';
import about from './src/pages/about.mjs';
import services from './src/pages/services.mjs';
import execution from './src/pages/execution.mjs';
import contact from './src/pages/contact.mjs';

for (const page of [home, about, services, execution, contact]) {
  writeFileSync(new URL(page.file, import.meta.url), layout(page));
  console.log('built', page.file);
}
