import { develop, judged, keep, views } from './2.4.8-on-tests~photographs.mjs';
import { promises } from './2.4.8-on-tests~reader.mjs';

const [asked, ...named] = process.argv.slice(2);
const names = Object.keys(views).filter(name => named.length === 0 || named.some(one => name.includes(one)));
const seen = await develop(names);
if (asked === 'approve') {
    await keep(seen);
    console.log(`${names.length} views approved as they are`);
} else {
    const { check, report } = promises('the view');
    for (const name of names) check(`${name} looks as it was approved`, ...judged(name, seen[name]));
    report();
}
