import { readFileSync } from 'node:fs';
import { arrive, library, photograph, promises, read, seed, settle } from './2.4.8-on-tests~reader.mjs';

const inserted = name => [...readFileSync(new URL(`../design/${name}`, import.meta.url), 'utf8').matchAll(/<Append\s+identifier="([^"]+)"\s+type="([^"]+)"/gu)].map(([, identifier, type]) => `${identifier}${type}`);

const { browser, page } = await read('public-design/#manuals');
const { check, report } = promises('the Section Catalogue');

const measure = () => page.evaluate(() => {
    const box = element => {
        const { left, top, width, height, bottom } = element.getBoundingClientRect();
        return { left: Math.round(left), top: Math.round(top), width: Math.round(width), height: Math.round(height), bottom: Math.round(bottom) };
    };
    const shown = element => element !== null && element.getClientRects().length > 0;
    const square = link => {
        if (link === null) return null;
        const style = getComputedStyle(link, '::before');
        return `${style.borderTopColor} ${style.backgroundColor}`;
    };
    const catalogue = document.querySelector('nav .pd-section-catalogue');
    const group = catalogue?.querySelector('.pd-catalogue-group');
    const open = document.querySelector('nav .pa-table-of-contents .pd-paragraph.pa-open')?.parentElement.closest('.pd-section > *');
    const depth = heading => {
        let count = 0;
        for (let at = heading.closest('.pd-section'); at !== null; at = at.parentElement.closest('.pd-section')) count += 1;
        return count;
    };
    return {
        address: location.hash,
        scroll: Math.round(scrollY),
        line: innerHeight * .4,
        viewport: innerHeight,
        shown: shown(catalogue),
        nav: box(document.querySelector('nav')),
        heads: [...document.querySelectorAll('nav .pd-parts, nav .pd-catalogue-head')].filter(shown).map(head => ({ label: head.querySelector('.pd-label').textContent.trim(), ...box(head) })),
        group: group === null || group === undefined ? null : { text: group.textContent.trim(), href: group.querySelector('a')?.getAttribute('href') ?? null },
        rows: [...(catalogue?.querySelectorAll('.pd-catalogue-entry') ?? [])].map(row => ({
            text: row.textContent.trim(),
            href: row.querySelector('a')?.getAttribute('href') ?? null,
            links: row.querySelectorAll('a').length,
            here: row.classList.contains('pa-here'),
            edge: getComputedStyle(row).borderInlineStartColor,
            square: square(row.querySelector('a')),
        })),
        folder: (() => {
            const folder = catalogue?.querySelector(':scope > .pd-folder') ?? null;
            const toggle = folder?.querySelector(':scope > .pd-toggle') ?? null;
            if (folder === null || toggle === null) return null;
            return {
                last: catalogue.lastElementChild === folder,
                name: toggle.textContent.trim(),
                open: toggle.getAttribute('aria-expanded') === 'true',
                reached: toggle.tabIndex === 0 && toggle.getAttribute('role') === 'button',
                font: getComputedStyle(toggle).fontFamily,
                words: getComputedStyle(catalogue.querySelector('.pd-catalogue-entry')).fontFamily,
                line: Number.parseFloat(getComputedStyle(folder).borderTopWidth),
                files: [...folder.querySelectorAll('.pd-file')].map(file => ({ name: file.textContent.trim(), href: file.querySelector('a')?.getAttribute('href') ?? null, shown: shown(file), font: getComputedStyle(file).fontFamily })),
                ...box(folder),
            };
        })(),
        all: [...(catalogue?.children ?? [])].filter(row => !row.classList.contains('pd-folder')).slice(2).map(row => ({ group: row.classList.contains('pd-catalogue-group'), href: row.querySelector('a') === null ? null : new URL(row.querySelector('a').href).hash })),
        turns: [...(catalogue?.querySelectorAll('.pd-turns > *') ?? [])].map(turn => turn.getAttribute('href')),
        nested: catalogue?.querySelectorAll('a a').length ?? 0,
        headings: [...document.querySelectorAll('.pd-chapter.pa-open .pd-section .pd-heading')].filter(heading => heading.closest('nav') === null).map(heading => ({ id: heading.id, text: heading.textContent.trim(), top: Math.round(heading.getBoundingClientRect().top), depth: depth(heading) })),
        contents: open === null || open === undefined ? null : { edge: getComputedStyle(open).borderInlineStartColor, square: square(open.querySelector('a.pd-canonical-interactive')) },
    };
});
const marked = seen => seen.rows.flatMap((row, at) => row.here ? [at] : []);
const click = async selector => {
    await page.evaluate(selector => document.querySelector(selector).click(), selector);
    await settle(900);
    return measure();
};
const row = at => `nav .pd-section-catalogue .pd-catalogue-entry:nth-of-type(${at + 3}) a`;

try {
    let seen = await measure();
    const rows = seen.rows;
    check('the part lists the open chapter\'s sections in the chapter\'s order, each by its name', rows.length > 1 && rows.length === seen.headings.length && rows.every((one, at) => one.href === `#${seen.headings[at].id}` && one.text !== '' && seen.headings[at].text.startsWith(one.text)), { rows: rows.map(one => one.text), headings: seen.headings.map(one => one.id) });
    check('the rows stand under the chapter\'s name, a link to the chapter\'s top', seen.group?.text === 'Manuals' && seen.group.href?.endsWith('#manuals') === true, seen.group);
    check('at the top of the chapter no section is marked, and only the forward turn goes anywhere', marked(seen).length === 0 && seen.turns[0] === null && seen.turns[1] === rows[0].href, { marked: marked(seen), turns: seen.turns });

    const shut = seen.folder;
    check('the part ends with a folder named this, in lowercase and in the font of code, under a line, and it is shut', shut !== null && shut.last && shut.name === 'this' && !shut.open && shut.reached && shut.line > 0 && shut.font !== shut.words && /mono/iu.test(shut.font) && shut.files.length > 0 && shut.files.every(file => !file.shown), shut);
    seen = await click('nav .pd-section-catalogue > .pd-folder > .pd-toggle');
    const files = inserted('1.3-manuals.tsx');
    check('a click on it lists every file that the chapter inserts, in the chapter\'s order, each by its name and its type', seen.folder.open && seen.folder.files.every(file => file.shown) && seen.folder.files.map(file => file.name).join() === files.join() && files.length > 0, { shown: seen.folder.files.map(file => file.name), inserted: files });
    check('a file that the library serves at an address is a link to that address, and any other file is its name alone', seen.folder.files.some(file => file.href !== null) && seen.folder.files.some(file => file.href === null) && seen.folder.files.every(file => (file.href !== null) === /\.(html|png|jpe?g|pdf)$/u.test(file.name) && (file.href === null || file.href.endsWith(file.name))), seen.folder.files.map(file => `${file.name}: ${file.href}`));
    check('the rows of the sections keep their places when it opens, and the Navigator still stands inside the window', seen.rows.length === rows.length && seen.rows.every((one, at) => one.href === rows[at].href) && seen.nav.bottom <= seen.viewport, { rows: seen.rows.length, nav: seen.nav.bottom, viewport: seen.viewport });
    await photograph(page, 'sections-this', { width: 300 });
    seen = await click('nav .pd-section-catalogue > .pd-folder > .pd-toggle');
    check('a second click shuts it', !seen.folder.open && seen.folder.files.every(file => !file.shown), { open: seen.folder.open });

    seen = await click(row(3));
    check('clicking a row turns the page to its section and puts the section\'s address in the bar', seen.address === rows[3].href && seen.headings[3].top >= -1 && seen.headings[3].top <= seen.line, { address: seen.address, top: seen.headings[3].top });
    check('that row alone is marked', marked(seen).join() === '3', { marked: marked(seen) });
    check('the mark is the open chapter\'s in the contents, the same line at the edge and the same square', seen.contents !== null && seen.rows[3].edge === seen.contents.edge && seen.rows[3].square === seen.contents.square && seen.rows[2].edge !== seen.rows[3].edge && seen.rows[2].square !== seen.rows[3].square, { row: [seen.rows[3].edge, seen.rows[3].square], unmarked: [seen.rows[2].edge, seen.rows[2].square], contents: seen.contents });
    await photograph(page, 'sections', { width: 300 });

    seen = await click('nav .pd-section-catalogue .pd-turns > :last-child');
    const forward = seen.address;
    seen = await click('nav .pd-section-catalogue .pd-turns > :first-child');
    check('clicking a turn in the head steps one section, forward or back', forward === rows[4].href && seen.address === rows[3].href && marked(seen).join() === '3', { forward, back: seen.address });

    await page.goBack();
    await settle(900);
    seen = await measure();
    check('the browser\'s back arrow turns the page back to the section before', seen.address === rows[4].href && marked(seen).join() === '4', { address: seen.address, marked: marked(seen) });

    seen = await click('nav .pa-table-of-contents a[href$="#manuals"]:not(.pd-canonical-interactive)');
    const down = seen.rows;
    seen = await click(row(3));
    await page.evaluate(top => scrollTo(0, scrollY + top - 100), seen.headings[1].top);
    await settle(500);
    seen = await measure();
    check('the mark follows the page as it scrolls, and the address stays', down.length > 4 && marked(seen).join() === '1' && seen.address === down[3].href, { marked: marked(seen), address: seen.address });

    const last = down.length - 1;
    await page.setViewport({ width: 1540, height: 2000 });
    await settle(800);
    seen = await click(row(last));
    check('clicking the last row marks it at the end of the page, where its section cannot reach the top', seen.headings[last].top > seen.line && marked(seen).join() === String(last), { top: seen.headings[last].top, line: seen.line, marked: marked(seen) });
    const ended = seen.scroll;
    seen = await click(row(last - 1));
    check('and clicking the row before it there moves the mark, though the page cannot move', seen.scroll === ended && seen.headings[last - 1].top > seen.line && marked(seen).join() === String(last - 1), { scroll: [ended, seen.scroll], top: seen.headings[last - 1].top, marked: marked(seen) });
    await page.evaluate(() => scrollTo(0, scrollY - 400));
    await settle(500);
    seen = await measure();
    check('the mark returns to the page once it is scrolled back from its end', marked(seen).join() !== String(last - 1), { marked: marked(seen) });
    await page.setViewport({ width: 1540, height: 884 });
    await settle(800);

    seen = await click('nav .pa-table-of-contents a[href$="#designs"]:not(.pd-canonical-interactive)');
    check('turning to another chapter lists that chapter\'s sections', seen.group?.text === 'Designs' && seen.rows.length > 0 && seen.rows.length === seen.headings.length && seen.rows.every((one, at) => one.href === `#${seen.headings[at].id}`) && marked(seen).length === 0, { group: seen.group, rows: seen.rows.map(one => one.text) });
    seen = await click(row(0));
    check('after the chapter and the section have changed, each row is one link and no link stands inside another', seen.rows.every(one => one.links === 1) && seen.nested === 0, { links: seen.rows.map(one => one.links), nested: seen.nested });

    seen = await click('nav .pa-table-of-contents a[href$="#libraries"]:not(.pd-canonical-interactive)');
    check('a chapter with no sections has no Sections part', seen.headings.length === 0 && !seen.shown && seen.heads.map(head => head.label).join() === 'contents', { headings: seen.headings.length, shown: seen.shown, heads: seen.heads.map(head => head.label) });

    seen = await click('nav .pa-table-of-contents a[href$="#books"]:not(.pd-canonical-interactive)');
    await settle(1500);
    seen = await measure();
    const two = seen.headings.filter(heading => heading.depth <= 2);
    check('a chapter whose sections have sections inside them lists both levels, and each section that has others stands as a group above them', seen.all.some(one => one.group) && seen.all.length === two.length && seen.all.every((one, at) => one.href === `#${two[at].id}` && one.group === (two[at].depth === 1 && two[at + 1]?.depth === 2)), { rows: seen.all.map(one => `${one.group ? 'group ' : ''}${one.href}`) });
    await seed(page, { notes: 3 });
    seen = await measure();
    const [contents, sections, annotations] = seen.heads;
    check('with annotations the Navigator has three heads, one width and one height', seen.heads.map(head => head.label).join() === 'contents,sections,annotations' && [sections, annotations].every(head => head.left === contents.left && head.width === contents.width && head.height === contents.height), seen.heads);
    check('the Navigator still stands inside the window, the annotations beneath the sections', seen.nav.bottom <= seen.viewport && annotations.top > sections.bottom, { nav: seen.nav.bottom, viewport: seen.viewport });
    await photograph(page, 'sections-annotations', { width: 300 });

    await arrive(page, `${library}public-design/#books`);
    await settle(1500);
    seen = await measure();
    if (seen.folder?.open === false) seen = await click('nav .pd-section-catalogue > .pd-folder > .pd-toggle');
    const many = inserted('1.1-books.tsx');
    check('in another chapter it lists the files of that chapter', seen.folder?.open === true && seen.folder.files.map(file => file.name).join() === many.join() && many.join() !== files.join(), { shown: seen.folder?.files.map(file => file.name), inserted: many });

    await page.setViewport({ width: 390, height: 844 });
    await arrive(page, `${library}public-design/#table-of-contents`);
    const bare = await page.evaluate(() => [...document.querySelectorAll('.pd-section-catalogue')].filter(one => one.getClientRects().length > 0).length);
    check('where the Table of Contents is the page itself, as on a phone, there is no Sections part', bare === 0, { shown: bare });
} finally {
    await page.setViewport({ width: 1540, height: 884 }).catch(() => undefined);
    await seed(page, { notes: 0, shown: false }).catch(() => undefined);
    report();
    await browser.close();
}
