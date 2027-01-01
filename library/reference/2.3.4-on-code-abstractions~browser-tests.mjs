import { arrive, followLink, library, promises, quiet, read, settle } from './2.4.8-on-tests~reader.mjs';

const { browser, page } = await read('public-design/#books--book');
const { check, report } = promises('a figure of a Code Abstraction that a reader navigates');

const facts = (diagram = 'Book') => page.evaluate(diagram => {
    const seen = element => element.checkVisibility({ visibilityProperty: true });
    const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate')].find(plate => plate.dataset.diagram === diagram && seen(plate));
    const plate = [...document.querySelectorAll('.pd-illustrator .pd-drawn.pa-shown .pd-plates > .pd-plate')].find(one => one.dataset.diagram === diagram);
    const art = figure?.querySelector('.pd-frame > .pd-art') ?? figure?.querySelector('.pd-art');
    const definition = figure?.parentElement.querySelector(':scope > .pd-definition') ?? null;
    const section = figure?.closest('.pd-section');
    const box = figure?.getBoundingClientRect();
    const slide = figure?.closest('.pa-slide')?.getBoundingClientRect();
    return {
        below: definition === null || slide === undefined ? 0 : Math.round(definition.getBoundingClientRect().bottom - slide.bottom),
        found: figure !== undefined,
        opened: figure?.dataset.class ?? null,
        head: figure?.querySelector('.pd-head')?.textContent ?? null,
        art: art?.textContent ?? null,
        classes: art === undefined ? [] : [...art.querySelectorAll('.pd-n, .pd-t')].map(piece => piece.textContent),
        reached: art === undefined ? [] : [...art.querySelectorAll('.pd-n, .pd-t')].map(piece => piece.matches('a[href]') || (piece.getAttribute('role') === 'button' && piece.tabIndex === 0)),
        count: art?.querySelector('.pd-count')?.textContent ?? null,
        illustrated: plate === undefined ? [] : [...plate.querySelectorAll('.pd-art .pd-n')].map(piece => piece.tagName),
        pressed: plate === undefined ? null : plate.querySelectorAll('.pd-art [role="button"]').length,
        defined: definition?.querySelector('.pd-definition-name')?.textContent ?? null,
        relations: definition === null ? [] : [...definition.querySelectorAll('.pd-relation:not(.pd-relation-count)')].map(relation => relation.lastChild.textContent.replace(/[‹›]/gu, '')),
        lists: definition === null ? [] : [...definition.querySelectorAll('.pd-relations, .pd-composition-rows, .pd-subclass-names')].map(list => list.querySelectorAll('.pd-relation.pa-type, .pd-composition-row, .pd-subclass').length),
        lines: definition === null ? [] : [...definition.querySelectorAll('.pd-composition-row')].map(line => line.firstElementChild.textContent),
        paragraphs: section === undefined || section === null ? null : [...section.querySelectorAll(':scope > .pd-paragraph')].filter(seen).length,
        top: box === undefined ? null : Math.round(box.top + scrollY),
        height: box === undefined ? null : Math.round(box.height),
        figure: figure === undefined ? null : [Math.round(figure.parentElement.getBoundingClientRect().width), Math.round(figure.parentElement.getBoundingClientRect().height)].join(' by '),
        length: document.documentElement.scrollHeight,
        place: window.openPlace(),
    };
}, diagram);
const press = async (within, name, diagram = 'Book') => {
    await page.evaluate((within, name, diagram) => {
        const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate')].find(plate => plate.dataset.diagram === diagram && plate.checkVisibility({ visibilityProperty: true }));
        const scope = within === '.pd-definition' ? figure.parentElement : figure;
        const said = piece => (piece.childElementCount === 0 ? piece.textContent : piece.matches('[role="button"]') ? piece.lastChild?.textContent ?? '' : '').replace(/[‹›]/gu, '');
        [...scope.querySelectorAll(`${within} *`)].find(piece => piece.closest('.pd-rest') === null && said(piece) === name)?.click();
    }, within, name, diagram);
    await settle(400);
    await quiet(page);
    return facts(diagram);
};
const piece = (within, name, diagram = 'Book') => page.evaluateHandle((within, name, diagram) => {
    const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate')].find(plate => plate.dataset.diagram === diagram && plate.checkVisibility({ visibilityProperty: true }));
    return [...figure.querySelectorAll(`${within} *`)].find(piece => piece.closest('.pd-rest') === null && piece.childElementCount === 0 && (name === null ? piece.matches('a[href].pd-n') : piece.textContent === name)) ?? null;
}, within, name, diagram);
const lights = () => page.evaluate(() => {
    const seen = element => element.checkVisibility({ visibilityProperty: true });
    const sides = selector => {
        const found = [...document.querySelectorAll(selector)];
        const paged = found.filter(each => each.closest('.pd-illustrator') === null);
        return { figure: paged.filter(seen).length, others: paged.length - paged.filter(seen).length, illustrator: found.length - paged.length };
    };
    return { frame: sides('.pd-f.pa-over'), square: sides('.pd-class-note') };
});
const point = async element => {
    await element?.hover();
    await settle(400);
    const pointed = await lights();
    await page.mouse.move(2, 2);
    await settle(300);
    return [pointed, await lights()];
};
const word = async text => {
    const link = (await page.evaluateHandle(text => {
        const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate')].find(plate => plate.checkVisibility({ visibilityProperty: true }));
        return [...figure?.closest('.pd-section').querySelectorAll(':scope > .pd-paragraph a[href]') ?? []].find(link => link.textContent.trim() === text) ?? null;
    }, text)).asElement();
    await link?.click();
    await settle(900);
    await quiet(page);
    return link !== null;
};
const covered = name => page.evaluate(name => {
    const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate')].find(plate => plate.checkVisibility({ visibilityProperty: true }));
    const square = figure.querySelector('.pd-class-note button')?.getBoundingClientRect();
    if (square === undefined) return [name, 'no square'];
    const walker = document.createTreeWalker(figure.querySelector('.pd-art'), NodeFilter.SHOW_TEXT);
    const under = [];
    while (walker.nextNode()) {
        const { currentNode: node } = walker;
        [...node.data].forEach((character, at) => {
            if (character.trim() === '') return;
            const range = new Range();
            range.setStart(node, at);
            range.setEnd(node, at + 1);
            const box = range.getBoundingClientRect();
            if (box.left < square.right - 1 && box.right > square.left + 1 && box.top < square.bottom - 3 && box.bottom > square.top + 3) under.push(character);
        });
    }
    return under.length === 0 ? null : [name, under.join('')];
}, name);
const go = async address => {
    await followLink(page, address);
    await settle(900);
    await quiet(page);
};

try {
    await settle(1500);
    await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(tab => tab.textContent.includes('abstraction'))?.click());
    await settle(700);
    const rest = await facts();
    check('the figure Book is on its slide, at rest, with its paragraph under it', rest.found && rest.opened === null && rest.head === '[ Book ]' && rest.paragraphs > 0, [rest.head, rest.paragraphs]);

    const [pointed, left] = await point((await piece('.pd-art', 'Chapter')).asElement());
    check('the pointer over a class in a figure brightens the frame of its box, and the square of its note stands beside it', pointed.frame.figure > 0 && pointed.square.figure === 1, pointed);
    check('and no other figure of the chapter and no plate of the Illustrator has that light', pointed.frame.others === 0 && pointed.square.others === 0 && pointed.frame.illustrator === 0 && pointed.square.illustrator === 0, pointed);
    check('and when the pointer leaves, the frame is as it was and the square stays', left.frame.figure === 0 && left.square.figure === 1, left);
    const [plates] = await point((await page.evaluateHandle(() => [...document.querySelectorAll('.pd-illustrator .pd-drawn.pa-shown .pd-plates .pd-art .pd-n')].find(one => one.textContent === 'Chapter') ?? null)).asElement());
    check('the pointer over a class in a plate of the Illustrator brightens that class in the plates, and nothing in a figure of the Page', plates.frame.illustrator > 0 && plates.square.illustrator === 1 && plates.frame.figure === 0 && plates.frame.others === 0, plates);

    const chapter = await press('.pd-art', 'Chapter');
    check('a click on a class shows the diagram of that class', chapter.opened === 'Chapter' && chapter.art.includes('│ Chapter │'), chapter.art);
    check('and the head has the name of the figure and the class', chapter.head === '[ Book › Chapter ]', chapter.head);
    check('and the address of the page is the same', chapter.place === rest.place, chapter.place);
    check('and the figure is where it was', chapter.top === rest.top, [rest.top, chapter.top]);
    check('and the page is as long as it was', chapter.length === rest.length, [rest.length, chapter.length]);
    check('and the class in the Illustrator is a link, as before', chapter.illustrated.length > 0 && chapter.illustrated.every(tag => tag === 'A') && chapter.pressed === 0, [chapter.illustrated, chapter.pressed]);
    check('the diagram has a column for a relation of the class', ['types', '◆ has', '△ subclasses', 'on'].some(head => chapter.art.includes(head)), chapter.art);
    const copy = await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-rest')].map(rest => ({ text: rest.textContent.trim().length, reached: rest.querySelectorAll('a, button, [role="button"], [tabindex]').length })));
    check('and the characters that keep the room of the figure at rest have nothing that a reader can reach', copy.length === 1 && copy[0].text > 0 && copy[0].reached === 0, copy);
    check('and the Tab key reaches every class in it', chapter.reached.length > 1 && chapter.reached.every(Boolean), chapter.reached);
    check('the words about the class are under the figure, in the place of the paragraph', chapter.defined === 'Chapter' && chapter.paragraphs === 0, [chapter.defined, chapter.paragraphs]);

    const [, base] = chapter.classes;
    const over = (await piece('.pd-art', base)).asElement();
    await over?.hover();
    await settle(400);
    const lit = await page.evaluate(() => [...CSS.highlights.get('pa-lit-figure') ?? []].map(range => range.startContainer.parentElement).filter(element => element.closest('.pd-rest') === null).map(element => element.closest('.pd-definition') === null ? 'figure' : 'words'));
    await page.mouse.move(2, 2);
    await settle(300);
    check('the pointer over a class in the diagram lights that class in the diagram and in the words', lit.includes('figure') && lit.includes('words'), [base, lit]);

    check('each line of what a class has begins with many or one, as in the figure', chapter.lines.length > 0 && chapter.lines.every(first => first === 'many' || first === 'one'), chapter.lines);

    const second = await press('.pd-art', base);
    check('a click on a class in the diagram shows that class', base !== undefined && second.opened === base && second.head === `[ Book › Chapter › ${base} ]`, second.head);
    check('and the figure is as large as it was, where it was', second.height === chapter.height && second.top === chapter.top, [chapter.height, second.height]);

    const again = await press('.pd-head', 'Chapter');
    check('a click on an earlier class in the head goes back to it', again.opened === 'Chapter' && again.head === '[ Book › Chapter ]', again.head);

    const [related] = again.relations;
    const third = await press('.pd-definition', related);
    check('a click on a class in the words shows that class', related !== undefined && third.opened === related && third.defined === related, [related, third.opened]);

    await press('.pd-head', 'Book');
    const book = await press('.pd-art', 'Book');
    const turned = book.count === null ? book : await press('.pd-art', book.count);
    check('the count of a long list turns to the next classes, and the figure keeps its size', book.count !== null && turned.art !== book.art && turned.opened === 'Book' && turned.height === book.height && turned.length === rest.length, [book.count, turned.count]);

    await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate[data-class] .pd-frame > .pd-art .pd-n')][0]?.focus());
    await page.keyboard.press('Escape');
    await settle(400);
    const escaped = await facts();
    check('Escape goes back one, and at rest the figure has its own characters', escaped.opened === null && escaped.head === '[ Book ]' && escaped.art === rest.art, escaped.head);
    check('and the page is still at the same address, with its paragraph', escaped.place === rest.place && escaped.paragraphs === rest.paragraphs, escaped.place);

    const once = await press('.pd-art', 'Chapter');
    const home = await press('.pd-head', 'Book');
    check('a click on the name of the figure in the head returns it to rest', once.opened === 'Chapter' && home.opened === null && home.art === rest.art, home.head);

    const linked = (await piece('.pd-art', null)).asElement();
    const tabs = await browser.pages();
    await page.keyboard.down('Control');
    await linked?.click();
    await page.keyboard.up('Control');
    await settle(1200);
    const after = await browser.pages();
    const kept = await facts();
    check('a click with Ctrl on a class opens its place in the manual in a new tab, and the figure stays at rest', linked !== null && after.length === tabs.length + 1 && kept.opened === null, [after.length - tabs.length, kept.opened]);
    for (const other of after) if (!tabs.includes(other)) await other.close();

    await press('.pd-art', 'Chapter');
    await go('#books--writing');
    await go('#books--book');
    const returned = await facts();
    check('a figure is at rest when a reader returns to its slide', returned.opened === null && returned.head === '[ Book ]', returned.head);

    const said = await word('Chapters');
    const named = await facts();
    check('a click on a class in the words under a figure opens it in that figure, as a click in the figure does', said && named.opened === 'Chapter' && named.place === rest.place && named.top === rest.top, [named.opened, named.place]);
    await page.keyboard.press('Escape');
    await settle(400);
    const afterwards = await facts();
    check('and Escape closes it, wherever the focus is, and the words are back', afterwards.opened === null && afterwards.paragraphs === rest.paragraphs && afterwards.place === rest.place, [afterwards.opened, afterwards.paragraphs, afterwards.place]);
    await go('#books--manual');
    await word('Book');
    const crossed = await facts('Manual');
    check('a word that the figure has opens there, also when it links to another slide', crossed.opened === 'Book' && crossed.place === '#books--manual', [crossed.opened, crossed.place]);
    await page.keyboard.press('Escape');
    await settle(400);
    const elsewhere = await word('Designs');
    const gone = await page.evaluate(() => ({ address: location.hash, opened: document.querySelectorAll('.pa-page.pa-open .pd-diagram [data-class]').length }));
    check('and a reference that is no class of the figure goes to its own place', elsewhere && gone.address === '#designs' && gone.opened === 0, gone);
    await go('#books--book');
    await word('Chapters');
    check('and after a visit to another chapter a click on a class in the words still opens it', (await facts()).opened === 'Chapter', (await facts()).opened);

    await go('#books--book');
    const before = (await browser.pages()).length;
    const [listed] = await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator .pd-drawn.pa-shown .pd-plates > .pd-plate[data-diagram="Writing"] .pd-art .pd-n')].filter(name => name.textContent === 'Section').map(name => { name.click(); return name.textContent; }).slice(0, 1));
    await settle(1200);
    await quiet(page);
    const paged = await facts('Writing');
    check('a click on a class in the Illustrator opens it in its figure in the Page, and no other tab', listed === 'Section' && paged.opened === 'Section' && paged.place.endsWith('--writing') && (await browser.pages()).length === before, [paged.opened, paged.place, (await browser.pages()).length - before]);

    await page.keyboard.press('Escape');
    await settle(400);
    check('and Escape closes that one too', (await facts('Writing')).opened === null, (await facts('Writing')).opened);

    await go('#books--book');
    const under = [];
    for (const name of ['Chapter', 'Theme', 'Cover', 'Synopsis']) {
        await (await piece('.pd-art', name)).asElement()?.hover();
        await settle(300);
        const hidden = await covered(name);
        if (hidden !== null) under.push(hidden);
    }
    await page.mouse.move(2, 2);
    check('the square of the note on a class covers no character of the figure', under.length === 0, under);

    await press('.pd-art', 'Chapter');
    const counts = [];
    for (let turn = 0; turn < 4; turn++) {
        const at = await page.evaluate(() => { const count = [...document.querySelectorAll('.pa-page.pa-open .pd-relation-count')].find(count => count.checkVisibility({ visibilityProperty: true })); const text = count?.textContent ?? null; count?.click(); return text; });
        counts.push(at);
        await settle(200);
    }
    const remaining = counts.map(count => /^… (\d+) more$/u.exec(count ?? '')?.[1]).filter(count => count !== undefined).map(Number);
    check('the count of a long list counts what is left, and after the last classes it leads back to the first', remaining.length > 1 && counts.includes('… first 3') && remaining[1] < remaining[0], counts);
    await press('.pd-head', 'Book');

    const diagrams = await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-diagram')].map(diagram => ({ address: `#${diagram.id}`, name: diagram.querySelector(':scope > .pd-plate')?.dataset.diagram })));
    const longer = [];
    const closed = [];
    const long = [];
    const below = [];
    const sized = [];
    const grown = [];
    let walked = 0;
    for (const diagram of diagrams) {
        await go(diagram.address);
        const before = await facts(diagram.name);
        const seen = new Set();
        const sizes = [];
        let opened = before;
        for (let step = 0; step < 3; step++) {
            const name = opened.classes.find(one => !seen.has(one));
            if (name === undefined) break;
            seen.add(name);
            const next = await press('.pd-art', name, diagram.name);
            if (next.opened === null) { step--; continue; }
            opened = next;
            walked++;
            if (opened.length !== before.length || opened.top !== before.top) longer.push([diagram.name, opened.opened, before.length, opened.length]);
            if (opened.lists.some(count => count > 4)) long.push([diagram.name, opened.opened, opened.lists]);
            if (opened.below > 0) below.push([diagram.name, opened.opened, opened.below]);
            sizes.push(opened.figure);
        }
        if (opened.opened === null) closed.push(diagram.name);
        const tall = size => Number(String(size).split(' by ')[1]);
        if (new Set(sizes).size > 1 || tall(sizes[0]) < tall(before.figure) || tall(sizes[0]) - tall(before.figure) > 30) sized.push([diagram.name, before.figure, ...sizes]);
        if (sizes[0] !== before.figure) grown.push([diagram.name, tall(sizes[0]) - tall(before.figure)]);
    }
    check('every figure of the chapter opens a class', diagrams.length > 0 && closed.length === 0, closed);
    check('and the page keeps its length, and the figure its place, on every class of a walk of three', walked > diagrams.length && longer.length === 0, [walked, longer]);
    check('and the words about a class show no more than four of a list at a time', long.length === 0, long);
    check('and the words about a class end above the end of their slide', below.length === 0, below);
    check('and a figure keeps its size from one class to the next, and one whose own characters have fewer rows than a diagram grows once, by two rows at most', sized.length === 0, { faults: sized, grown });

    await arrive(page, `${library}public-reference-manual/#on-interactives`);
    await page.waitForFunction(() => document.querySelectorAll('.pa-page.pa-open .pd-diagram .pd-art .pd-n').length > 0, { timeout: 30000 });
    await quiet(page);
    const unmodelled = await page.evaluate(() => {
        const names = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram .pd-art .pd-n')];
        const dead = names.filter(name => name.matches('[role="button"], [tabindex]') && !name.matches('a[href]'));
        names.find(name => !name.matches('a[href]'))?.click();
        return { names: names.length, dead: dead.map(name => name.textContent) };
    });
    await settle(400);
    const still = await page.evaluate(() => document.querySelectorAll('.pa-page.pa-open .pd-diagram [data-class]').length);
    check('in a chapter with no model, a name in a figure is a link or it is text, and a click opens no class', unmodelled.names > 0 && unmodelled.dead.length === 0 && still === 0, { ...unmodelled, still });
} finally {
    report();
    await browser.close();
}
