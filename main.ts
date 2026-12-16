import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const id = readdirSync('/input')[0].replace(/\.in$/, '');
let s = readFileSync('/input/' + id + '.in', 'latin1');
s = s.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
// Email pass, equivalent to /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g
// but anchored on '@' to avoid regex backtracking over every word.
const isLocal = (c: number) =>
  (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || (c >= 48 && c <= 57) ||
  c === 46 || c === 95 || c === 37 || c === 43 || c === 45;
const isDom = (c: number) =>
  (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || (c >= 48 && c <= 57) ||
  c === 46 || c === 45;
const isAlpha = (c: number) => (c >= 65 && c <= 90) || (c >= 97 && c <= 122);
let out = '';
let pos = 0;
let copied = 0;
for (;;) {
  const at = s.indexOf('@', pos);
  if (at < 0) break;
  let L = at;
  while (L > pos && isLocal(s.charCodeAt(L - 1))) L--;
  if (L === at) { pos = at + 1; continue; }
  let R = at + 1;
  while (R < s.length && isDom(s.charCodeAt(R))) R++;
  // Rightmost dot in (at+1, R) followed by >=2 letters: regex backtracking order.
  let end = -1;
  for (let p = R - 1; p > at + 1; p--) {
    if (s.charCodeAt(p) !== 46) continue;
    let q = p + 1;
    while (q < R && isAlpha(s.charCodeAt(q))) q++;
    if (q - p >= 3) { end = q; break; }
  }
  if (end < 0) { pos = at + 1; continue; }
  out += s.slice(copied, L) + '[EMAIL]';
  pos = end;
  copied = end;
}
s = out + s.slice(copied);
s = s.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
writeFileSync('/output/' + id + '.out', s, 'latin1');
