// Builds the site for hosting (Netlify / Cloudflare Pages) into dist/:
// every game's HTML and CSS is minified, and all JavaScript (inline and the
// shared .js files) is obfuscated, so the code is hard to read in the browser.
// The source files in this folder are not changed.  Run: npm run build
import fs from 'node:fs';
import path from 'node:path';
import { minify } from 'html-minifier-terser';
import JavaScriptObfuscator from 'javascript-obfuscator';

const SRC = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(SRC, 'dist');
const NOT_SITE = new Set(['build.mjs']);
const BANNER = '/* © כל הזכויות שמורות לרועי צוברי */\n';

// Top-level names stay as they are, because the games share them across files
// (Berries, GAMES, SUBJECTS) and tests use window.__<game> hooks.
const OBF = {
  compact: true,
  renameGlobals: false,
  identifierNamesGenerator: 'hexadecimal',
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayThreshold: 0.75,
  splitStrings: true,
  splitStringsChunkLength: 8,
  controlFlowFlattening: false, // keeps the games fast on old phones
  deadCodeInjection: false,
  selfDefending: false,
  unicodeEscapeSequence: false,
  target: 'browser',
  seed: 1,
};

const obfuscate = (code) => JavaScriptObfuscator.obfuscate(code, OBF).getObfuscatedCode();

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);

const files = fs.readdirSync(SRC).filter((f) => !NOT_SITE.has(f) && /\.(html|js)$/.test(f));
for (const f of files) {
  const src = fs.readFileSync(path.join(SRC, f), 'utf8');
  let out;
  if (f.endsWith('.js')) {
    out = BANNER + obfuscate(src);
  } else {
    // Obfuscate each inline <script> (not ones with src= or a non-JS type).
    const withJs = src.replace(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi, (all, attrs = '', code) => {
      if (/\bsrc\s*=/i.test(attrs) || /\btype\s*=\s*["']?(?!text\/javascript)/i.test(attrs) || !code.trim()) return all;
      return `<script${attrs}>${obfuscate(code).replace(/<\/script/gi, '<\\/script')}</script>`;
    });
    out = await minify(withJs, {
      collapseWhitespace: true,
      conservativeCollapse: true,
      removeComments: true,
      minifyCSS: true,
      minifyJS: false,
    });
    // The notice goes after <!DOCTYPE html>, so the page doesn't fall into quirks mode.
    out = out.replace(/^(<!DOCTYPE html>)?/i, (d) => (d || '') + '<!-- © כל הזכויות שמורות לרועי צוברי -->');
  }
  fs.writeFileSync(path.join(OUT, f), out);
  console.log(`${f}: ${src.length} → ${out.length}`);
}
// Ready-made libraries are already minified and carry their own licenses, so they are copied as they are.
fs.cpSync(path.join(SRC, 'vendor'), path.join(OUT, 'vendor'), { recursive: true });
