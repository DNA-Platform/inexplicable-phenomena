import { arrive, photograph, promises, read, settle, workbench } from './o2-the-tests-of-this-book~reader.mjs';

const width = 1536;
const height = 864;
const { browser, page } = await read('public-designs/#books', { width, height });
const { check, report } = promises('the sketches');
const errors = [];
page.on('pageerror', error => errors.push(error.message));

const measured = selectors => page.evaluate(selectors => Object.fromEntries(Object.entries(selectors).map(([name, selector]) => {
    const one = [...document.querySelectorAll(selector)].find(each => each.getClientRects().length > 0);
    if (one === undefined) return [name, null];
    const { x, width } = one.getBoundingClientRect();
    const { fontFamily, fontSize, lineHeight, fontStyle, color } = getComputedStyle(one);
    return [name, { x: Math.round(x), width: Math.round(width), type: [fontFamily, fontSize, lineHeight, fontStyle, color].join(' ') }];
})), selectors);
const visit = async (file, chapter) => {
    await page.goto('about:blank');
    await page.goto(`${workbench}/design/${file}#${chapter}`, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
};
const box = (selector, at = 0) => page.evaluate((selector, at) => {
    const one = [...document.querySelectorAll(selector)].filter(each => each.getClientRects().length > 0)[at];
    one.scrollIntoView({ block: 'center' });
    const { x, y, width, height } = one.getBoundingClientRect();
    return { x, y, width, height };
}, selector, at);
const over = async (selector, at) => {
    const { x, y, width, height } = await box(selector, at);
    await page.mouse.move(x + width / 2, y + height / 2, { steps: 3 });
    await settle(260);
};
const press = async (selector, at) => {
    await over(selector, at);
    await page.mouse.down();
    await page.mouse.up();
    await settle(60);
};
const margin = async (selector, name) => {
    const { x, y, width } = await box(selector);
    await page.mouse.move(x + width - 6, y + 10, { steps: 3 });
    await settle(260);
    await page.evaluate((selector, name) => {
        const writing = [...document.querySelectorAll(selector)].find(each => each.getClientRects().length > 0);
        [...writing.querySelectorAll('.pd-interactives .pd-mark')].find(one => one.getAttribute('aria-label')?.startsWith(name)).setAttribute('data-wanted', '');
    }, selector, name);
    await press('[data-wanted]');
    await page.evaluate(() => document.querySelector('[data-wanted]')?.removeAttribute('data-wanted'));
};
const text = selector => page.evaluate(selector => [...document.querySelectorAll(selector)].find(each => each.getClientRects().length > 0)?.textContent ?? '', selector);
const count = selector => page.evaluate(selector => [...document.querySelectorAll(selector)].filter(each => each.getClientRects().length > 0).length, selector);
const now = () => page.evaluate(() => ({ ...kept.now, steps: kept.steps.length, at: kept.at }));

const navigator = (place, selectors) => place.evaluate(selectors => {
    const drawn = (selector, ...styles) => {
        const one = [...document.querySelectorAll(selector)].find(each => each.getClientRects().length > 0);
        if (one === undefined) return null;
        const { x, width, height } = one.getBoundingClientRect();
        const style = getComputedStyle(one);
        return [Math.round(x), Math.round(width), Math.round(height), ...styles.map(name => style[name])].join(' ');
    };
    const under = (above, below) => { const [one, other] = [above, below].map(selector => [...document.querySelectorAll(selector)].find(each => each.getClientRects().length > 0)?.getBoundingClientRect()); return one === undefined || other === undefined ? null : Math.round(other.top - one.bottom); };
    return {
        outline: drawn(selectors.navigator, 'borderTopColor', 'borderRightColor'),
        head: drawn(selectors.head, 'backgroundColor', 'boxShadow'),
        annotations: drawn(selectors.annotations, 'backgroundColor', 'boxShadow'),
        group: drawn(selectors.group, 'color', 'fontSize', 'lineHeight'),
        divider: under(selectors.lastRow, selectors.annotations) === null ? null : under(selectors.lastRow, selectors.annotations) < 40,
    };
}, selectors);
const inLibrary = { navigator: 'nav.pd-container', head: 'nav .pd-parts', annotations: '.pd-annotation-catalogue > .pd-catalogue-head', group: '.pd-catalogue-group > .pd-interactive', lastRow: 'nav .pd-section:last-of-type' };
const inSketch = { navigator: '.pd-navigator', head: '.pd-contents > .pd-catalogue-head', annotations: '.pd-annotations > .pd-catalogue-head', group: '.pd-annotations .pa-group', lastRow: '.pd-contents .pd-row:last-child' };

const sketches = {
    '1.1-books~interactives.html': ['icons', 'interactions', 'composition', 'color', 'examples'],
    'o3-the-template-of-this-book~template.html': ['begin', 'writing', 'drawing'],
};

try {
    const regions = { navigator: 'nav.pd-container', page: '.pd-chapter.pa-open.pd-canonical', illustrator: '.pd-illustrations' };
    const type = { title: '.pd-chapter.pa-open.pd-canonical .pd-title', subtitle: '.pd-chapter.pa-open.pd-canonical .pa-subtitle', paragraph: '.pd-chapter.pa-open.pd-canonical > .pd-paragraph', heading: '.pd-chapter.pa-open.pd-canonical .pd-heading' };
    const library = { ...await measured(regions), ...await measured(type) };
    await page.evaluate(() => document.querySelector('.pa-page.pa-open .pd-figure .pd-bookmark-interactive').click());
    await settle(600);
    const beside = await navigator(page, inLibrary);
    const drawn = { navigator: '.pd-navigator', page: '.pd-page .pd-title', illustrator: '.pd-illustrations', title: '.pd-page .pd-title', subtitle: '.pd-page .pa-subtitle', paragraph: '.pd-page .pd-paragraph', heading: '.pd-page .pd-heading' };

    for (const [file, chapters] of Object.entries(sketches)) {
        const name = file.split('~')[1];
        await page.setViewport({ width, height });
        await visit(file, chapters[0]);
        const seen = await measured(drawn);
        check(`${name} has the library's three regions, to the pixel`, Object.keys(regions).every(one => seen[one].x === library[one].x && seen[one].width === library[one].width), Object.fromEntries(Object.keys(regions).map(one => [one, [seen[one].x, seen[one].width, library[one].x, library[one].width]])));
        check(`${name} is set in the library's own type`, Object.keys(type).every(one => seen[one] === null || seen[one].type === library[one].type), Object.keys(type).filter(one => seen[one] !== null && seen[one].type !== library[one].type).map(one => [one, seen[one].type, library[one].type]));
        const standing = await navigator(page, inSketch);
        check(`${name} has the library's Navigator, Annotations right beneath the contents, every line in its own grey`, beside.annotations !== null && JSON.stringify(standing) === JSON.stringify(beside), [standing, beside]);
        const wide = [];
        for (const [wide_, tall] of [[1280, 800], [820, 1100], [390, 844]]) {
            await page.setViewport({ width: wide_, height: tall });
            for (const chapter of chapters) {
                await page.evaluate(chapter => { location.hash = chapter; }, chapter);
                await settle(60);
                const { past, words } = await page.evaluate(() => ({ past: document.documentElement.scrollWidth - innerWidth, words: document.querySelector('.pd-page .pd-chapter:not([hidden]) .pd-title').getBoundingClientRect().width }));
                if (past > 0 || words > 656) wide.push([wide_, chapter, past, words]);
            }
        }
        check(`${name} never runs past the edge, or wider than the book, at 1280, 820 or 390`, wide.length === 0, wide);
    }

    await page.setViewport({ width, height });
    await page.evaluate(() => localStorage.clear());
    await visit('1.1-books~interactives.html', 'icons');
    check('Annotations is there when the page is first opened, with a bookmark and a highlight in it', await count('.pd-annotations .pd-row:not(.pa-nothing)') === 3, await text('.pd-annotations .pd-rows'));
    const stepped = [];
    for (const press of [1, 1, 1]) {
        await page.evaluate(() => document.querySelectorAll('.pd-annotations .pd-catalogue-head .pd-pair button')[1].click());
        await settle(60);
        stepped.push(await page.evaluate(() => document.querySelector('.pd-annotations .pa-here .pd-words')?.textContent));
    }
    check('its arrows step from one annotation to the next, and go round', stepped[0] === 'The Set' && stepped[1] !== stepped[0] && stepped[2] === stepped[0], stepped);
    await page.evaluate(() => document.querySelector('.pd-annotations .pa-group').click());
    const closed = await count('.pd-annotations .pd-row:not(.pa-nothing)');
    await page.evaluate(() => document.querySelector('.pd-annotations .pa-group').click());
    check('a chapter in it folds and unfolds', closed === 1 && await count('.pd-annotations .pd-row:not(.pa-nothing)') === 3, closed);
    await page.evaluate(() => { kept.change({ ...kept.empty }); scrollTo(0, 0); });
    check('and it stays when nothing is left in it', await count('.pd-annotations > .pd-catalogue-head') === 1 && (await text('.pd-annotations .pd-rows')) === 'Nothing yet', await text('.pd-annotations .pd-rows'));

    const icons = await page.evaluate(() => design.interactives.map(one => {
        const cell = [...document.querySelectorAll('[data-figure="set"] .pd-set > div')].find(each => each.textContent === one.name);
        const button = cell.querySelector('button');
        const before = button.querySelector('svg').outerHTML.replace(/clip-\d+/gu, '');
        const size = button.querySelector('svg').getBoundingClientRect();
        const send = kind => button.dispatchEvent(new PointerEvent(kind, { bubbles: true, button: 0 }));
        if (one.held) send('pointerdown');
        else button.click();
        const after = button.querySelector('svg').outerHTML.replace(/clip-\d+/gu, '');
        if (one.held) dispatchEvent(new PointerEvent('pointerup'));
        return { id: one.id, changed: before !== after, chosen: document.querySelector('.pd-workbench h3').textContent === one.name, size: `${size.width} ${size.height}` };
    }));
    check('every icon answers a press and opens in the Illustrator', icons.length === 15 && icons.every(one => one.changed && one.chosen), icons.filter(one => !one.changed || !one.chosen));
    check('all fifteen are one size', new Set(icons.map(one => one.size)).size === 1, [...new Set(icons.map(one => one.size))]);
    const rest = await page.evaluate(() => design.interactives.filter(one => twins(one.id).length > 0).map(one => [one.id, twins(one.id)]));
    check('no two icons look alike when they are off', rest.length === 0, rest);
    const choices = await page.evaluate(() => {
        const missed = [];
        let drawings = 0;
        let worn = 0;
        for (const { id } of design.interactives) {
            choose(id);
            const [ways, colours] = document.querySelectorAll('.pd-workbench .pd-choices');
            [...ways.children].forEach((button, at) => { drawings += 1; button.click(); if (pick(id) !== at || !button.classList.contains('pa-chosen')) missed.push([id, at]); });
            ways.firstChild.click();
            [...colours.children].forEach((button, at) => { worn += 1; button.click(); if (design.colourOf(id) !== Object.keys(design.colours)[at]) missed.push([id, 'colour', at]); });
        }
        design.set({ picks: {}, colours: {} });
        return { drawings, worn, missed };
    });
    check('every way to draw an icon and every color it can wear can be picked', choices.missed.length === 0 && choices.drawings > 40 && choices.worn === 180, choices);
    const made = await page.evaluate(() => design.interactives.map(one => [one.id, [...madeOf(one.id)]]));
    check('every icon is made of a square, a triangle or a line', made.every(([, parts]) => parts.length > 0), made);
    await over('.pd-parts > button', 1);
    check('pointing at a part fades the icons made without it', await count('.pd-family .pa-without') > 5, await text('[data-figure="parts"] .pd-caption'));

    await margin('.pd-page .pd-paragraph', 'Write a note');
    await page.keyboard.type('Say this first.');
    check('a note written in a margin is kept and listed', Object.values((await now()).notes)[0] === 'Say this first.' && (await text('.pd-annotations')).includes('Say this first.'), (await now()).notes);
    check('and a harvest can read it', (await page.evaluate(() => localStorage.getItem('design-notes'))).includes('Interactives design / Icons / '), await page.evaluate(() => localStorage.getItem('design-notes')));
    await margin('.pd-page .pd-figure', 'Bookmark');
    await margin('.pd-page .pd-heading', 'Fold');
    check('folding a heading puts its section away', await count('[data-figure="parts"]') === 0, await count('[data-figure="parts"]'));
    await margin('.pd-page .pd-heading', 'Unfold');
    const line = await box('.pd-page .pd-paragraph .pd-words');
    await page.mouse.move(line.x + 4, line.y + 11);
    await page.mouse.down();
    await page.mouse.move(line.x + 210, line.y + 11, { steps: 8 });
    await page.mouse.up();
    await settle(60);
    check('words dragged across are highlighted and listed', (await now()).highlights.length === 1 && await page.evaluate(() => ink.size) === 1, (await now()).highlights);
    check('the annotations are the bookmark, the highlight and the note', await count('.pd-annotations .pd-row:not(.pa-nothing)') === 4, await text('.pd-annotations .pd-rows'));
    await page.reload({ waitUntil: 'networkidle0' });
    check('all three are there after a reload', await count('.pd-annotations .pd-row:not(.pa-nothing)') === 4, await text('.pd-annotations .pd-rows'));
    await over('.pd-annotations .pd-row .pd-mark', 0);
    const red = await page.evaluate(() => document.querySelector('.pd-annotations .pd-row .pd-mark:not([hidden])').getAttribute('aria-label'));
    await page.mouse.down();
    await page.mouse.up();
    await settle(60);
    check('pointing at a mark in the list offers to delete it, and a press does', red === 'Delete this' && await count('.pd-annotations .pd-row:not(.pa-nothing)') === 3, [red, await count('.pd-annotations .pd-row:not(.pa-nothing)')]);
    await margin('.pd-page .pd-title', 'Undo');
    check('undo brings it back', await count('.pd-annotations .pd-row:not(.pa-nothing)') === 4, await now());
    const stages = [];
    for (const name of ['Reset this', 'Reset everything', 'Put it all back']) {
        await margin('.pd-page .pd-paragraph', name);
        stages.push(await count('.pd-annotations .pd-row:not(.pa-nothing)'));
    }
    check('reset clears the paragraph, then everything, then puts it all back', stages.join() === '2,0,4', stages);
    await margin('.pd-page .pd-title', 'One sentence');
    const focused = await page.evaluate(() => { const [first, second] = [...document.querySelectorAll('.pd-page .pd-paragraph')].find(one => one.getClientRects().length > 0).querySelectorAll('.pd-sentence'); return [getComputedStyle(first).color, getComputedStyle(second).color]; });
    check('focus lights one sentence', focused[0] !== focused[1], focused);
    await margin('.pd-page .pd-title', 'Read it all');
    await margin('.pd-page .pd-paragraph', 'Turn these off');
    check('Interactive Reading off leaves one mark in every margin', await page.evaluate(() => [...document.querySelectorAll('.pd-page .pd-interactives')].every(one => one.children.length === 1)), await page.evaluate(() => document.querySelector('.pd-page .pd-interactives').children.length));
    await margin('.pd-page .pd-paragraph', 'Turn these on');
    await page.evaluate(() => { kept.change({ ...kept.empty }); scrollTo(0, 0); });

    await page.keyboard.press('ArrowRight');
    await settle(60);
    check('the right arrow turns to Interactions', (await text('.pd-page .pd-title')).startsWith('Interactions'), await text('.pd-page .pd-title'));
    await press('[data-figure="ways"] .pd-way:nth-child(1) button');
    const bent = await page.evaluate(() => [document.querySelector('[data-figure="ways"] .pd-band').classList.contains('pa-folded'), document.querySelector('.pd-schematic.pa-used .brass').textContent.length > 0, document.querySelector('.pd-schematic.pa-used').textContent.includes('Press')]);
    check('a press folds, and its schematic lights beside it', bent.every(Boolean), bent);
    const held = await box('[data-figure="ways"] .pd-way:nth-child(3) button');
    await page.mouse.move(held.x + 13, held.y + 13);
    await page.mouse.down();
    await settle(60);
    const holding = await page.evaluate(() => document.querySelectorAll('[data-figure="ways"] .pa-brief').length);
    await page.mouse.up();
    await settle(60);
    check('a hold lasts as long as it is held', holding === 1 && await page.evaluate(() => document.querySelectorAll('[data-figure="ways"] .pa-brief').length) === 0, holding);
    for (let turns = 0; turns < 8; turns += 1) await page.evaluate(() => document.querySelector('.pd-ring button:last-child').click());
    check('eight turns come round to where they began', await page.evaluate(() => trial.ring) === 0, await page.evaluate(() => trial.ring));
    await page.evaluate(() => document.querySelector('[data-figure="arrival"] .pd-controls button:last-child').click());
    check('a slower speed slows the margins of the page', await page.evaluate(() => document.querySelector('.pd-book').style.getPropertyValue('--linger')) === '0.8s', await page.evaluate(() => document.querySelector('.pd-book').style.getPropertyValue('--linger')));

    await page.evaluate(() => { location.hash = 'composition'; });
    await settle(60);
    await press('.pd-stack');
    check('a press puts the layers together', await count('.pd-stack.pa-together') === 1, await text('[data-figure="layers"] .pd-caption'));
    const before = await page.evaluate(() => document.querySelector('.pd-chapter:not([hidden]) .pd-paragraph .pd-interactives').children.length);
    await page.evaluate(() => [...document.querySelectorAll('.pd-list')].find(one => one.textContent.startsWith('Paragraph')).querySelector('button').click());
    const after = await page.evaluate(() => document.querySelector('.pd-chapter:not([hidden]) .pd-paragraph .pd-interactives').children.length);
    check('a mark added to a list is in this page\'s own margins', after === before + 1, [before, after]);
    await page.evaluate(() => document.querySelector('[data-figure="lists"] .pd-controls button').click());
    const pages = await page.evaluate(() => {
        const toggles = [...document.querySelectorAll('.pd-toggles button')];
        const small = document.querySelector('[data-figure="together"] .pd-small');
        const seen = new Set();
        const unread = [];
        for (let page = 0; page < 64; page += 1) {
            toggles.forEach((button, at) => { if ((button.getAttribute('aria-pressed') === 'true') !== Boolean(page & 1 << at)) button.click(); });
            seen.add(document.querySelector('[data-figure="together"] .pd-caption').textContent);
            if (small.scrollWidth > small.clientWidth || small.querySelector('.pd-long').getBoundingClientRect().height === 0) unread.push(page);
        }
        return { seen: seen.size, unread };
    });
    check('any of the six can be on with any of the others, sixty-four pages', pages.seen === 64 && pages.unread.length === 0, pages);

    await page.evaluate(() => { location.hash = 'color'; });
    await settle(60);
    const inks = await page.evaluate(() => [...document.querySelectorAll('.pd-passage .ink')].map(one => [one.dataset.ink, getComputedStyle(one).color, getComputedStyle(one).fontSize, getComputedStyle(one).fontWeight]));
    check('five words say five things in five colors, in one font', new Set(inks.map(one => one[1])).size === 5 && new Set(inks.map(one => one[2] + one[3])).size === 1, inks);
    await press('.pd-wear > button', 4);
    check('a row of colors is worn by the whole page', await page.evaluate(() => design.colourOf('bookmark')) === 'pencil', await text('[data-figure="wear"] .pd-caption'));
    await page.evaluate(() => document.querySelector('.pd-again').click());
    check('and starting over puts every choice back', await page.evaluate(() => design.colourOf('bookmark')) === 'tiffany', await page.evaluate(() => design.settings));
    await page.evaluate(() => document.querySelector('.pd-passage [data-ink="goes"]').click());
    await settle(100);
    check('a word that goes somewhere goes there', (await text('.pd-page .pd-title')).startsWith('Composition'), await text('.pd-page .pd-title'));

    await page.evaluate(() => { location.hash = 'examples'; });
    await settle(60);
    await press('[data-figure="place"] .pd-margin button');
    await press('[data-figure="place"] .pd-side > button', 2);
    await press('[data-figure="place"] .pd-side .pd-row.pa-in > .pd-words');
    check('a kept place is come back to', await text('[data-figure="place"] .pd-caption') === 'And there you are.', await text('[data-figure="place"] .pd-caption'));
    for (const at of [0, 1]) {
        const passage = await box('[data-figure="mind"] .pd-drag');
        await page.mouse.move(passage.x + 10 + at * 190, passage.y + 10);
        await page.mouse.down();
        await page.mouse.move(passage.x + 110 + at * 190, passage.y + 10, { steps: 6 });
        await page.mouse.up();
    }
    await settle(60);
    const marked = await count('[data-figure="mind"] .pa-lit:not(i)');
    await press('[data-figure="mind"] .pd-margin button', 0);
    const undone = await count('[data-figure="mind"] .pa-lit:not(i)');
    check('each highlight is a step, and back takes one away', marked > undone && undone > 0 && await count('.pd-history > i') === 3, [marked, undone]);
    await press('[data-figure="room"] .pd-first button');
    await press('[data-figure="room"] .pd-third button', 1);
    check('the lists swap and the drawing slides', await page.evaluate(() => [...document.querySelectorAll('[data-figure="room"] .pd-half')].map(one => one.style.top).join()) === '62%,0px' && await count('.pd-room.pa-slid') === 1, await text('[data-figure="room"] .pd-caption'));

    await page.evaluate(() => document.querySelector('.pd-illustrator-bar .pd-controls button:last-child').click());
    await settle(400);
    check('the Illustrator slides over the words', (await page.evaluate(() => document.querySelector('.pd-illustrator').getBoundingClientRect().x)) === 272, await page.evaluate(() => document.querySelector('.pd-illustrator').getBoundingClientRect().x));
    await page.keyboard.press('Escape');
    await page.evaluate(() => document.querySelector('.pd-illustrator-bar .pd-controls button:first-child').click());
    const light = await page.evaluate(() => getComputedStyle(document.querySelector('.pd-illustrations')).backgroundColor);
    check('and turns to the light', light === 'rgb(246, 247, 244)', light);
    await page.evaluate(() => document.querySelector('.pd-illustrator-bar .pd-controls button:first-child').click());
    await page.goto(`${workbench}/design/1.1-books~interactives.html?alone#color`, { waitUntil: 'networkidle0' });
    check('popped out, an illustration stands alone', await count('.pd-page') === 0 && await count('.pd-palette') === 1, [await count('.pd-page'), await count('.pd-palette')]);
    await page.goto(`${workbench}/design/1.1-books~interactives.html?device=screen`, { waitUntil: 'networkidle0' });
    const small = await page.evaluate(() => [...document.querySelectorAll('body > .pd-mark')].map(one => { const { x, y } = one.getBoundingClientRect(); return [Math.round(x / innerWidth * 4), Math.round(y / innerHeight * 3)].join(); }));
    check('on the small screen it shows twelve icons, four across and three down', small.length === 12 && new Set(small).size === 12, small);

    await visit('o3-the-template-of-this-book~template.html', 'drawing');
    await press('.pd-options > button', 1);
    await page.reload({ waitUntil: 'networkidle0' });
    check('a choice pressed in the template is still chosen after a reload', (await text('[data-figure="choice"] .pd-caption')).startsWith('The second way'), await text('[data-figure="choice"] .pd-caption'));
    await page.evaluate(() => localStorage.clear());
    await page.goto(`${workbench}/design/1.1-books~design.html?device=desktop`, { waitUntil: 'networkidle0' });
    const frame = page.frames().find(one => one.url().includes('?frame'));
    const asked = await page.evaluate(() => ({ questions: document.querySelectorAll('.pd-question').length, today: [...document.querySelectorAll('.pd-choices')].every(one => one.firstElementChild.getAttribute('aria-pressed') === 'true'), room: innerHeight - [...document.querySelectorAll('.pd-choice')].at(-1).getBoundingClientRect().bottom, settled: [...document.querySelectorAll('.pd-adjust-in > span')].map(one => one.textContent) }));
    check('the design of Books asks three questions, each beginning from today, and all of them fit', asked.questions === 3 && asked.today && asked.room >= 0, asked);
    check('it says what is already in the design, Interactive Reading among it', asked.settled.join() === 'The Three Regions,Interactive Reading,Full-width figures,The narrow devices', asked.settled);
    check('nothing is kept as an answer until a choice is pressed', await page.evaluate(() => localStorage.getItem('books-design-answers')) === null, await page.evaluate(() => localStorage.getItem('books-design-answers')));
    const pictured = await navigator(frame, inLibrary);
    check('the Books it shows has its Annotations too', pictured.annotations !== null && pictured.group !== null && pictured.outline === beside.outline, pictured);
    const shown = {
        1: () => document.querySelectorAll('.pd-legend.pa-current').length === 1 && document.querySelector('.pd-legend.pa-current').dataset.state === 'Page',
        2: () => document.querySelectorAll('.pd-legend').length === 5 && getComputedStyle(document.querySelector('.pd-legend.pa-current')).textDecorationColor !== getComputedStyle(document.querySelector('.pd-legend:not(.pa-current)')).textDecorationColor,
        4: () => document.querySelectorAll('.pd-key').length > 10 && document.querySelectorAll('.pd-key-row.pa-lit-key').length === 1,
        6: () => document.querySelectorAll('.pd-in-place').length === 1,
        7: () => document.querySelector('.pd-definition.pa-shown')?.textContent.startsWith('Cover') === true,
    };
    const unseen = [];
    for (const [at, see] of Object.entries(shown)) {
        await page.evaluate(at => document.querySelectorAll('.pd-choice')[at].click(), at);
        await settle(900);
        if (!(await frame.evaluate(see))) unseen.push(at);
    }
    check('and pressing a choice goes to the place and shows it working', unseen.length === 0, unseen);
    const answered = await page.evaluate(() => localStorage.getItem('books-design-answers'));
    check('what was pressed is kept for whoever asked', answered === JSON.stringify({ descriptions: 'lit', marker: 'line', accent: 'underline', keys: 'yes', definitions: 'beneath' }), answered);
    await page.evaluate(() => document.querySelector('.pd-back-to-today').click());
    await settle(200);
    check('and putting it back leaves nothing behind', await frame.evaluate(() => document.querySelectorAll('.pd-legends, .pd-key, .pd-definition, .pd-glossary, .pd-in-place').length) === 0, await frame.evaluate(() => document.querySelectorAll('.pd-legends, .pd-key, .pd-definition, .pd-glossary, .pd-in-place').length));
    check('nothing went wrong in any of them', errors.length === 0, errors);

    for (const [file, chapters] of Object.entries(sketches)) for (const chapter of chapters) {
        await page.evaluate(() => localStorage.clear());
        await arrive(page, `${workbench}/design/${file}#${chapter}`);
        await photograph(page, `sketches-${chapter}`);
    }
} finally {
    report();
    await browser.close();
}
