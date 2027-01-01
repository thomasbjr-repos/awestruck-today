// Short links for social posts, one per platform so each can be counted
// (Cloudflare Web Analytics counts views by page address).
//   /yt-0102/  the January 2 story, from YouTube     /yt/  today's story, for profile links
import { entryPath } from './entries.mjs';

export const SHORT_CODES = ['yt', 'ig', 'fb', 'x', 'tt'];

// `live` is sorted oldest first. A date's first story keeps the plain link for good;
// the same date in a later year adds its year (/yt-010228/), so old posts never change target.
export function shortLinks(live, day) {
  const links = [];
  const taken = new Set();
  const add = (suffix, entry) => { for (const c of SHORT_CODES) links.push({ short: c + suffix, entry }); };
  for (const e of live) {
    const [y, m, d] = e.date.split('-');
    const plain = `-${m}${d}`;
    const suffix = taken.has(plain) ? plain + y.slice(2) : plain;
    if (taken.has(suffix)) continue; // a second story on the same date
    taken.add(suffix);
    add(suffix, e);
  }
  const current = live.filter(e => e.date === day).at(-1) || live.at(-1);
  if (current) add('', current);
  return links.map(l => ({ ...l, path: entryPath(l.entry) }));
}
