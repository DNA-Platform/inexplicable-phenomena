import { join } from 'node:path';
import { followLink, library, photos, promises, quiet, read, settle } from './2.4.8-on-tests~reader.mjs';

const { check, report } = promises('the visit of a reader');
const laptop = { width: 1536, height: 826 };
const phone = { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 };

const watching = () => {
    const shown = element => element.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    const inside = ({ left, top, right, bottom, width, height }) => width > 0 && height > 0 && right > 0 && bottom > 0 && left < innerWidth && top < innerHeight;
    const sides = { contents: [0, .16], page: [.16, .65], illustrator: [.65, 1], anywhere: [0, 1] };
    const centre = ({ left, top, width, height }) => ({ x: left + width / 2, y: top + height / 2 });
    const reached = (element, { x, y }) => {
        const top = document.elementFromPoint(x, y);
        return top !== null && (element.contains(top) || top.contains(element));
    };
    const texts = () => {
        const found = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const { currentNode: node } = walker;
            if (node.data.trim() === '' || node.parentElement.closest('style, script') !== null || !shown(node.parentElement)) continue;
            const range = new Range();
            range.selectNodeContents(node);
            const [box] = range.getClientRects();
            if (box !== undefined && inside(box)) found.push({ element: node.parentElement, said: node.data.trim(), box });
        }
        return found;
    };
    const named = () => [...document.querySelectorAll('a[href], button, [role="button"]')].filter(shown).map(element => ({ element, said: (element.getAttribute('aria-label') ?? element.textContent).trim(), box: element.getBoundingClientRect() })).filter(({ box }) => inside(box));
    const slide = () => {
        const seen = [...document.querySelectorAll('.pa-page.pa-open .pa-slide')].filter(slide => slide.querySelector('.pa-slide') === null && shown(slide) && inside(slide.getBoundingClientRect()));
        const opened = document.getElementById(decodeURIComponent(window.openPlace().slice(1)));
        return seen.find(slide => slide.contains(opened)) ?? seen[0];
    };
    const figure = () => [...slide()?.querySelectorAll('.pd-plate, .pd-figure:not(:has(.pd-plate))') ?? []].find(shown);
    const words = element => {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, node => node.data.trim() !== '' && node.parentElement.closest('button, [role="button"]') === null && shown(node.parentElement) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        return nodes;
    };
    const frame = () => {
        const open = slide();
        const writing = open?.querySelector('.pd-heading');
        return { time: performance.now(), slide: writing === undefined || writing === null ? null : words(writing)[0]?.data.trim() ?? null, top: Math.round(open?.getBoundingClientRect().top ?? 0), scrolled: Math.round(scrollY), address: location.hash };
    };
    let frames = [];
    let faded = [];
    let acted = 0;
    let running = false;
    addEventListener('transitionrun', event => {
        if (event.propertyName === 'opacity') faded.push(event.target);
    }, true);
    for (const kind of ['pointerdown', 'keydown']) addEventListener(kind, () => { if (acted === 0) acted = performance.now(); }, true);
    const run = () => {
        if (!running) return;
        frames.push(frame());
        requestAnimationFrame(run);
    };
    window.visit = {
        find(said, { side = 'anywhere', within = 'page', small = false, beside, at = 0 } = {}) {
            const [from, to] = sides[side].map(part => part * innerWidth);
            const drawn = figure()?.getBoundingClientRect();
            const row = beside === undefined ? undefined : texts().find(one => one.said === beside && centre(one.box).x >= from && centre(one.box).x <= to)?.box;
            const placed = ({ box }) => {
                const { x, y } = centre(box);
                if (x < from || x > to) return false;
                if (beside !== undefined && (row === undefined || y < row.top || y > row.bottom || x < row.right)) return false;
                if (within === 'figure') return drawn !== undefined && x > drawn.left && x < drawn.right && y > drawn.top && y < drawn.bottom;
                if (within === 'words') return drawn !== undefined && x > drawn.left && x < drawn.right && y > drawn.bottom;
                return !small || box.width <= 24;
            };
            const same = one => one.said.toUpperCase() === said.toUpperCase();
            const found = [...(small ? [] : texts()), ...named()].filter(one => same(one) && placed(one)).map(one => ({ ...centre(one.box), element: one.element })).filter(one => reached(one.element, one));
            const one = found.at(at);
            return one === undefined ? null : { x: one.x, y: one.y };
        },
        arrived() {
            const root = document.getElementById('root');
            if (root === null || !Object.keys(root).some(key => key.startsWith('__reactContainer'))) return false;
            if (location.hash === '') return document.body.innerText.trim() !== '';
            const place = document.getElementById(decodeURIComponent(window.openPlace().slice(1)));
            return place !== null && shown(place) && inside(place.getBoundingClientRect());
        },
        said: said => texts().some(one => one.said.toUpperCase().includes(said.toUpperCase())),
        head: () => figure()?.querySelector('.pd-head')?.textContent ?? null,
        title: () => texts().filter(({ box }) => innerWidth < 700 || centre(box).x > innerWidth * .16 && centre(box).x < innerWidth * .65).map(({ element, said }) => ({ said, size: Number.parseFloat(getComputedStyle(element).fontSize) })).sort((one, other) => other.size - one.size)[0]?.said ?? null,
        highlighted: () => [...CSS.highlights.get('pa-highlight') ?? []].map(range => {
            const whole = new Range();
            whole.setStart(range.startContainer, range.startOffset);
            whole.setEnd(range.endContainer, range.endOffset);
            return whole.toString();
        }).join(' '),
        choices: within => {
            const drawn = figure().getBoundingClientRect();
            return named().filter(({ element, said, box }) => element.matches('[role="button"]') && /^\W*[A-Z][a-z]+\W*$/u.test(said) && centre(box).x > drawn.left && centre(box).x < drawn.right && (within === 'figure' ? centre(box).y > drawn.top + 40 && centre(box).y < drawn.bottom : centre(box).y > drawn.bottom)).map(({ said }) => said);
        },
        watch() {
            frames = [];
            faded = [];
            acted = 0;
            running = true;
            run();
        },
        seen() {
            running = false;
            const last = frame();
            const [first] = frames;
            const after = frames.filter(({ time }) => time > acted);
            const changed = after.find(({ slide, address }) => slide !== first.slide || address !== first.address);
            return {
                slide: last.slide,
                stayed: last.top === first.top && last.scrolled === first.scrolled,
                address: last.address,
                top: last.top,
                scrolled: last.scrolled,
                fades: faded.filter(element => element === slide()).length,
                after: acted === 0 || changed === undefined ? null : Math.round(changed.time - acted),
                empty: after.filter(({ slide }) => slide === null).length,
                moved: Math.max(0, ...after.map(({ top, scrolled }) => Math.abs(top - first.top))),
                worst: Math.round(Math.max(0, ...frames.slice(1).map(({ time }, index) => time - frames[index].time))),
            };
        },
        paragraph() {
            const writing = [...slide().querySelectorAll('.pd-paragraph')].find(writing => shown(writing) && writing.getBoundingClientRect().height > 20);
            const nodes = words(writing);
            const ending = nodes.find(node => node.data.includes('.'));
            const range = new Range();
            range.setStart(nodes[0], 0);
            range.setEnd(ending, ending.data.indexOf('.') + 1);
            const lines = [...range.getClientRects()];
            const { top, bottom } = writing.getBoundingClientRect();
            const note = named().find(({ said, box }) => said.startsWith('a note on ') && box.top > top - 12 && box.top < bottom && box.left > lines[0].left);
            return { said: range.toString(), from: { x: lines[0].left + 1, y: centre(lines[0]).y }, to: { x: lines.at(-1).right, y: centre(lines.at(-1)).y }, middle: { x: lines[0].left + 60, y: centre(lines[0]).y }, note: note === undefined ? null : centre(note.box) };
        },
    };
};

class Reader {
    constructor(browser, page, touch) {
        Object.assign(this, { browser, page, touch, felt: [], faults: [], doing: 'the arrival' });
        page.on('pageerror', error => this.faults.push([this.doing, error.message]));
        page.on('console', message => { if (message.type() === 'error' && !message.text().includes('https://react.dev/link/')) this.faults.push([this.doing, message.text().slice(0, 160)]); });
    }

    static async at(address, view = laptop) {
        const { browser, page } = await read(address, view);
        await page.evaluateOnNewDocument(watching);
        await page.setViewport({ deviceScaleFactor: 1, ...view });
        const reader = new Reader(browser, page, view.hasTouch === true);
        await page.goto('about:blank');
        await page.goto(`${library}${address}`, { waitUntil: 'networkidle0' });
        return reader;
    }

    async arrive(limit = 20000) {
        await this.page.waitForFunction(() => window.visit.arrived(), { timeout: limit, polling: 100 }).catch(error => {
            throw error.name === 'TimeoutError' ? new Error(`after ${limit / 1000} s the page does not show the place in its address, ${this.page.url()}`) : error;
        });
    }

    find(said, where) {
        return this.page.evaluate((said, where) => window.visit.find(said, where), said, where);
    }

    async seek(said, where = {}) {
        const { width, height } = this.page.viewport();
        for (let turns = 0; turns < 8; turns += 1) {
            const place = await this.find(said, where);
            if (place !== null || where.side !== 'illustrator') return place;
            await this.page.mouse.move(width * .82, height / 2);
            await this.page.mouse.wheel({ deltaY: height / 2 });
            await settle(300);
        }
        return null;
    }

    async click(said, where) {
        const place = await this.seek(said, where);
        if (place === null) throw new Error(`a reader sees no ${said} ${JSON.stringify(where ?? {})}`);
        if (this.touch) await this.page.touchscreen.tap(place.x, place.y);
        else {
            await this.page.mouse.move(place.x, place.y, { steps: 4 });
            await this.page.mouse.click(place.x, place.y, { delay: 60 });
        }
    }

    async swipe(up) {
        const { width, height } = this.page.viewport();
        const client = await this.page.createCDPSession();
        const touch = (type, y) => client.send('Input.dispatchTouchEvent', { type, touchPoints: y === undefined ? [] : [{ x: width / 2, y }] });
        await touch('touchStart', height * .8);
        for (let part = 1; part <= 12; part += 1) {
            await touch('touchMove', height * .8 - up * part / 12);
            await settle(16);
        }
        await touch('touchEnd');
        await client.detach();
    }

    async step(name, act) {
        this.doing = name;
        await this.page.evaluate(() => window.visit.watch());
        await act();
        await settle(500);
        await quiet(this.page);
        const seen = { ...await this.page.evaluate(() => window.visit.seen()), head: await this.page.evaluate(() => window.visit.head()) };
        this.felt.push([name, seen]);
        return seen;
    }

    async open(name, act) {
        this.doing = name;
        const began = Date.now();
        await Promise.all([this.page.waitForNavigation({ waitUntil: 'load' }), act()]);
        await this.arrive();
        const waited = Date.now() - began;
        await quiet(this.page);
        this.felt.push([name, { waited }]);
    }

    sees(said) {
        return this.page.evaluate(said => window.visit.said(said) || document.activeElement?.value === said, said);
    }

    written() {
        return this.page.evaluate(() => document.activeElement?.value ?? null);
    }

    photograph(name) {
        return this.page.screenshot({ path: join(photos, `visit-${name}.png`) });
    }
}

const still = (before, after) => after.top === before.top && after.scrolled === before.scrolled;
const next = reader => reader.click('▷', { side: 'page', small: true, at: 1 });
const contents = (reader, name) => reader.click(name, { side: 'contents' });

const visiting = async () => {
    const reader = await Reader.at('');
    const { page } = reader;
    try {
        await reader.arrive();
        await reader.open('a click on the library', () => reader.click('Library'));
        await reader.open('a click on the arrow of the design book', () => reader.click('▷', { side: 'contents', beside: '.Public Design' }));
        const opened = await reader.step('a click on its cover', () => reader.click('Design', { side: 'page' }));
        check('from the cover of the library, three clicks open Books at its first section', opened.address === '#books' && opened.slide === 'The Three Regions' && opened.scrolled === 0, opened);

        const arrow = await reader.step('the arrow at the head', () => next(reader));
        const mark = await reader.step('a click on a mark', () => reader.click('Sections', { side: 'page', small: true }));
        const key = await reader.step('the right arrow key', () => page.keyboard.press('ArrowRight'));
        const turned = [arrow, mark, key];
        check('the arrow at the head, a mark and the right arrow key each show another section, and the figure stays at its place', [opened, ...turned].map(({ slide }) => slide).join() === 'The Three Regions,Interactives,Sections,Annotations' && turned.every(each => still(opened, each) && each.moved === 0), turned);
        check('and each section fades in once', turned.every(({ fades }) => fades === 1), turned.map(({ fades }) => fades));
        const left = await reader.step('the back button', () => page.goBack());
        const back = await reader.step('the forward button', () => page.goForward());
        check('the address names the chapter at each section, one press of the back button leaves the chapter, and the forward button opens it at its beginning', turned.every(({ address }) => address === '#books') && left.address === '' && back.address === '#books' && back.slide === opened.slide && still(opened, back), { turned: turned.map(({ address }) => address), left, back });

        await reader.step('a click on Abstraction', () => reader.click('Abstraction', { side: 'page' }));
        const rest = await reader.step('a click on the mark of Book', () => reader.click('Book', { side: 'page', small: true }));
        const first = await reader.step('a click on a class in the figure', () => reader.click('Chapter', { side: 'page', within: 'figure' }));
        const second = await reader.step('a click on a class in its diagram', () => reader.click('Composition', { side: 'page', within: 'figure' }));
        const [choice] = await page.evaluate(() => window.visit.choices('words'));
        const third = await reader.step('a click on a class in the words', () => reader.click(choice, { side: 'page', within: 'words' }));
        const classes = [first, second, third];
        check('a class in a figure, a class in its diagram and a class in the words under it each open in the figure', first.head === '[ Book › Chapter ]' && second.head === '[ Book › Chapter › Composition ]' && third.head !== second.head, { choice, heads: classes.map(({ head }) => head) });
        const closed = [];
        for (let presses = 0; presses < 5 && closed.at(-1)?.head !== rest.head; presses += 1) closed.push(await reader.step('Escape', () => page.keyboard.press('Escape')));
        check('and Escape returns the figure to rest, one class at a time', rest.head === '[ Book ]' && closed.at(-1).head === rest.head && closed.length === 3, closed.map(({ head }) => head));
        check('and in all of that the page has not moved and has the same address', [...classes, ...closed].every(each => still(rest, each) && each.moved === 0 && each.address === rest.address), { rest, at: closed.at(-1) });

        await reader.step('a click on a tab of the Illustrator', () => reader.click('abstraction.txt', { side: 'illustrator' }));
        const led = await reader.step('a click on a figure in the Illustrator', () => reader.click('[ Writing ]', { side: 'illustrator' }));
        const title = await page.evaluate(() => window.visit.title());
        check('a click on a figure in the Illustrator shows its section, under the title of the chapter', led.head === '[ Writing ]' && title === 'Books' && still(rest, led), { led, title });
        const onward = await reader.step('the right arrow key', () => page.keyboard.press('ArrowRight'));
        check('and the right arrow key then shows the next section', onward.slide !== led.slide && onward.head !== led.head && still(rest, onward), onward);

        await reader.step('a click on Designs in Contents', () => contents(reader, 'Designs'));
        const other = await page.evaluate(() => window.visit.title());
        const again = await reader.step('a click on Books in Contents', () => contents(reader, 'Books'));
        check('a click in Contents opens another chapter, and a click on Books opens Books at its first section again', other === 'Designs' && again.slide === opened.slide && still(opened, again), { other, again });
        const repeated = [await reader.step('the arrow at the head, after a visit', () => next(reader)), await reader.step('a click on a mark, after a visit', () => reader.click('Sections', { side: 'page', small: true })), await reader.step('the right arrow key, after a visit', () => page.keyboard.press('ArrowRight'))];
        check('after the visit to another chapter the arrow, the marks and the key work as on arrival, with the same fade', repeated.map(({ slide, fades }) => `${slide} ${fades}`).join() === turned.map(({ slide, fades }) => `${slide} ${fades}`).join() && repeated.every(each => still(opened, each) && each.moved === 0), repeated);
        await reader.step('a click on Abstraction, after a visit', () => reader.click('Abstraction', { side: 'page' }));
        await reader.step('a click on the mark of Book, after a visit', () => reader.click('Book', { side: 'page', small: true }));
        const reopened = await reader.step('a click on a class in the figure, after a visit', () => reader.click('Chapter', { side: 'page', within: 'figure' }));
        const rested = await reader.step('Escape, after a visit', () => page.keyboard.press('Escape'));
        const word = await reader.step('a click on a word that the figure has', () => reader.click('Cover', { side: 'page', within: 'words' }));
        check('and so do the classes of a figure, Escape and the words under it', reopened.head === first.head && rested.head === rest.head && word.head === '[ Book › Cover ]' && still(rest, word) && word.address === rest.address, [reopened.head, rested.head, word.head, word.address]);
        await reader.step('Escape', () => page.keyboard.press('Escape'));

        const written = 'A thought about this sentence.';
        const sentence = await page.evaluate(() => window.visit.paragraph());
        const drawn = await reader.step('a sentence is highlighted', async () => {
            await page.mouse.move(sentence.from.x, sentence.from.y);
            await page.mouse.down();
            await page.mouse.move(sentence.to.x, sentence.to.y, { steps: 12 });
            await page.mouse.up();
        });
        const highlight = await page.evaluate(() => window.visit.highlighted());
        const noted = await reader.step('a note is written', async () => {
            const { note } = await page.evaluate(() => window.visit.paragraph());
            await page.mouse.move(sentence.middle.x, sentence.middle.y);
            await settle(500);
            await page.mouse.click(note.x, note.y);
            await settle(700);
            await page.keyboard.type(written, { delay: 20 });
            await settle(300);
        });
        await reader.photograph('note');
        check('a drag over a sentence highlights it and does not move the page', highlight.trim() === sentence.said.trim() && still(rest, drawn), { sentence: sentence.said, highlight });
        const place = await page.evaluate(() => {
            const { top, bottom } = document.activeElement.getBoundingClientRect();
            return { top: Math.round(top), bottom: Math.round(bottom), high: innerHeight };
        });
        check('the note beside it takes what is typed, and is whole on the screen', await reader.written() === written && place.top > 0 && place.bottom < place.high, { place, moved: noted.moved });
        await page.keyboard.press('Escape');
        await settle(600);
        await reader.open('a reload', () => page.reload());
        const reloaded = await reader.step('after a reload', () => settle(600));
        check('after a reload the chapter is at its beginning', reloaded.slide === opened.slide && reloaded.address === '#books' && still(opened, reloaded), reloaded);
        const returned = await reader.step('a click on the highlight in Annotations', () => reader.click(highlight.trim(), { side: 'contents' }));
        const kept = await page.evaluate(() => window.visit.highlighted());
        await reader.photograph('reloaded');
        const opening = async () => {
            const { middle } = await page.evaluate(() => window.visit.paragraph());
            await page.mouse.move(middle.x, middle.y);
            await settle(500);
            const { note } = await page.evaluate(() => window.visit.paragraph());
            await page.mouse.click(note.x, note.y);
            await settle(700);
        };
        await reader.step('the note is opened', opening);
        const remembered = await reader.written();
        check('and a click on the highlight in Annotations opens the section that has it, with the highlight and the note', returned.slide === rest.slide && returned.address === '#books' && kept === highlight && remembered === written, { slide: returned.slide, address: returned.address, kept, remembered });
        await reader.step('the note is removed', async () => {
            await page.keyboard.down('Control');
            await page.keyboard.press('a');
            await page.keyboard.up('Control');
            await page.keyboard.press('Backspace');
            await page.keyboard.press('Escape');
        });
        await reader.step('the highlight is removed', async () => {
            const { middle } = await page.evaluate(() => window.visit.paragraph());
            await page.mouse.click(middle.x, middle.y);
        });
        const ended = reader.felt.at(-1)[1];
        const cleared = await page.evaluate(() => window.visit.highlighted());
        await reader.photograph('cleared');
        check('an empty note is no note, and a click on a highlight removes it', cleared === '' && !await reader.sees(written), { cleared });

        const pressed = await reader.step('a button is pressed and let go in the margin', async () => {
            const place = await reader.find('light illustrations', { side: 'illustrator' });
            await page.mouse.move(place.x, place.y);
            await page.mouse.down();
            await page.mouse.move(4, 4, { steps: 8 });
            await page.mouse.up();
        });
        check('a press on a button that is let go in the margin of the window does nothing', pressed.address === ended.address && pressed.slide === ended.slide && still(ended, pressed), pressed);
        check('and in the whole visit the page has no error', reader.faults.length === 0, reader.faults);
    } catch (error) {
        await reader.photograph('lost');
        check('a reader finds everything that the visit needs', false, [reader.doing, error.message]);
    } finally {
        await reader.browser.close();
    }
    return reader;
};

const arriving = async () => {
    const reader = await Reader.at('public-design/#books--book');
    try {
        await reader.arrive();
        const arrived = await reader.step('the arrival at a link', () => settle(300));
        const before = await reader.step('the arrow at the head', () => next(reader));
        await reader.step('a click on Designs in Contents', () => contents(reader, 'Designs'));
        await reader.step('a click on Books in Contents', () => contents(reader, 'Books'));
        const after = await reader.step('the arrow at the head, after a visit', () => next(reader));
        check('a reader who arrives by a link at a section sees that section, and its Presentation fades before and after a visit to another chapter', arrived.head === '[ Book ]' && before.fades === 1 && after.fades === 1, { arrived: arrived.head, before: before.fades, after: after.fades });
        check('and that page has no error', reader.faults.length === 0, reader.faults);
    } catch (error) {
        await reader.photograph('lost-arriving');
        check('a reader who arrives by a link finds everything that the visit needs', false, [reader.doing, error.message]);
    } finally {
        await reader.browser.close();
    }
    return reader;
};

const thumbing = async () => {
    const reader = await Reader.at('', phone);
    const { page } = reader;
    const catalogue = () => reader.click('☐', { at: 1 });
    try {
        await reader.arrive();
        await reader.open('a tap on the library', () => reader.click('Library'));
        await reader.step('a tap on the square of the contents', catalogue);
        await reader.open('a tap on the arrow of the design book', () => reader.click('▷', { beside: '.Public Design' }));
        const opened = await reader.step('a tap on its cover', () => reader.click('Design'));
        check('on a phone, four taps go from the cover of the library to Books', opened.address === '#books' && await page.evaluate(() => window.visit.title()) === 'Books' && opened.scrolled === 0, opened);
        const slides = [opened.slide];
        for (let swipes = 0; swipes < 3; swipes += 1) slides.push((await reader.step('a swipe', () => reader.swipe(560))).slide);
        check('and a swipe goes down through its sections, and the address stays', new Set(slides).size > 1 && slides.every(slide => slide !== null) && (await page.evaluate(() => location.hash)) === '#books', slides);
        await reader.photograph('phone-swiped');

        await reader.step('a tap on the contents', async () => {
            await page.evaluate(() => scrollTo(0, 0));
            await catalogue();
        });
        await reader.photograph('phone-contents');
        const designs = await reader.step('a tap on Designs', () => reader.click('Designs'));
        const other = await page.evaluate(() => window.visit.title());
        await reader.step('a tap on the contents, after a visit', catalogue);
        const again = await reader.step('a tap on Books, after a visit', () => reader.click('Books'));
        check('and by the contents another chapter opens at its title, and Books again', other === 'Designs' && designs.scrolled === 0 && again.address === '#books' && again.scrolled === 0 && again.slide === opened.slide, { other, designs, again });

        await followLink(page, '#books--book');
        await reader.arrive();
        const rest = await reader.step('the section Book', () => settle(100));
        await reader.photograph('phone-figure');
        const first = await reader.step('a tap on a class in the figure', () => reader.click('Chapter', { within: 'figure' }));
        const second = await reader.step('a tap on a class in its diagram', () => reader.click('Composition', { within: 'figure' }));
        await reader.photograph('phone-class');
        const [choice] = await page.evaluate(() => window.visit.choices('words'));
        const third = await reader.step('a tap on a class in the words', () => reader.click(choice, { within: 'words' }));
        const closed = await reader.step('a tap on the name of the figure', () => reader.click('Book', { within: 'figure', at: 0 }));
        check('on a phone a class in a figure, a class in its diagram and a class in the words under it each open in the figure, and a tap on the name of the figure returns it to rest', first.head === '[ Book › Chapter ]' && second.head === '[ Book › Chapter › Composition ]' && third.head !== second.head && closed.head === rest.head, { choice, heads: [rest, first, second, third, closed].map(({ head }) => head) });
        check('and the page has not moved', [first, second, third, closed].every(each => each.stayed), [rest, first, second, third, closed].map(({ scrolled, top }) => [scrolled, top]));
        check('and on a phone the page has no error', reader.faults.length === 0, reader.faults);
    } catch (error) {
        await reader.photograph('lost-phone');
        check('a reader with a phone finds everything that the visit needs', false, [reader.doing, error.message]);
    } finally {
        await reader.browser.close();
    }
    return reader;
};

const visits = { laptop: visiting, link: arriving, phone: thumbing };
const asked = Object.keys(visits).filter(name => process.argv.includes(name));
const chosen = (asked.length === 0 ? Object.keys(visits) : asked).map(name => visits[name]);
const readers = [];
if (process.argv.includes('alone')) for (const visit of chosen) readers.push(await visit());
else readers.push(...await Promise.all(chosen.map(visit => visit())));
report();
if (process.argv.includes('felt')) for (const { felt } of readers) console.log(felt.map(([name, { waited, after, fades, moved, empty, worst }]) => waited === undefined ? `${name}: ${after} ms to the first change, ${fades} fades, moved ${moved}, empty ${empty}, longest frame ${worst}` : `${name}: ${waited} ms`).join('\n'), '\n');
