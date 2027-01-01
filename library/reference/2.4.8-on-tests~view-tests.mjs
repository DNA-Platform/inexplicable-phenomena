import { develop, judged, keep, views } from './2.4.8-on-tests~photographs.mjs';
import { promises } from './2.4.8-on-tests~reader.mjs';

const asked = process.argv.slice(2);
const approving = asked[0] === 'approve';
const named = approving ? asked.slice(1) : asked;
const names = Object.keys(views).filter(name => named.length === 0 || named.some(words => approving ? name === words : name.includes(words)));
if (names.length === 0 || approving && names.length !== named.length) {
    console.log(`An approval takes the whole name of each view, and nothing was approved. The views are:\n${Object.keys(views).join('\n')}`);
    process.exitCode = 1;
} else if (approving) {
    await keep(await develop(names));
    console.log(`approved: ${names.join('; ')}`);
} else {
    const seen = await develop(names);
    const { check, report } = promises('the view');
    for (const name of names) check(`${name} looks as it was approved`, ...judged(name, seen[name]));
    report();
}
