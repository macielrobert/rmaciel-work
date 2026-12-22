#!/usr/bin/env node
/* CHECK PAGES — which page each picture of a project lands on (toPages() in
   index.html). Run after touching it:  node tools/check-pages.js */
const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8');
const fn = src.match(/const PAGE_KINDS[\s\S]*?\n  }\n/)[0];
const toPages = new Function(fn + 'return toPages')();
const run = (list, words = true) => toPages(list.map(page => ({ page })), words)
  .map(p => p.kind + p.ims.join('+') + (p.words ? 'W' : '')).join(' ');
const same = (a, b) => require('assert').strictEqual(a, b);

same(run([undefined, undefined]), 'words0W whole1');                    // nothing named: words beside the first
same(run(['full', undefined, 'whole']), 'full0 words1W whole2');        // else the first that names nothing
same(run(['full', 'whole']), 'full0 wordsW whole1');                    // else a page of their own, second
same(run(['full', 'words', undefined]), 'full0 words1W whole2');        // the marked one wins
same(run(['words', 'words']), 'words0W whole1');                        // only once
same(run(['half', 'half', 'half'], false), 'half0+1 half2');            // halves pair up; an odd one stands alone
same(run(['half', 'full', 'half'], false), 'half0 full1 half2');        // only neighbours pair
same(run([undefined], false), 'whole0');                                // no words: no words page
same(run(['sideways'], false), 'whole0');                               // an unknown name is a whole picture
console.log('PASS  pages');
