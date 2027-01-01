import { arrive, followLink, library, promises, read, settle } from './2.4.8-on-tests~reader.mjs';

const { browser, page } = await read();
const { check, report } = promises('the Presentation');

const measure = () => page.evaluate(() => {
    const chapter = document.querySelector('.pd-chapter.pa-page.pa-open');
    const seen = element => element.checkVisibility({ visibilityProperty: true });
    const shown = element => element !== null && (seen(element) || [...element.querySelectorAll('.pd-figure, .pd-paragraph')].some(seen));
    const box = element => { const { left, top, right, bottom } = element.getBoundingClientRect(); return { left: Math.round(left), top: Math.round(top + scrollY), right: Math.round(right), bottom: Math.round(bottom + scrollY) }; };
    const name = section => section?.querySelector('.pd-heading')?.id ?? '';
    const sectionAt = address => document.getElementById((address ?? '').replace('#', ''))?.closest('.pd-section') ?? null;
    const local = link => {
        if (link === null || !link.hasAttribute('href')) return null;
        const url = new URL(link.href);
        return url.pathname === location.pathname ? url.hash : url.href;
    };
    const sections = [...chapter.querySelectorAll('.pd-section')];
    const presentations = sections.filter(section => section.classList.contains('pa-presentation'));
    const slides = sections.filter(section => section.classList.contains('pa-slide'));
    const catalogue = document.querySelector('.pd-section-catalogue');
    const rows = [...catalogue.children].slice(2).map(row => {
        const address = local(row.querySelector('a')) ?? '';
        const section = sectionAt(address);
        return {
            address,
            here: row.classList.contains('pa-here'),
            shown: shown(section),
            slide: section?.classList.contains('pa-slide') ?? false,
            presents: section?.classList.contains('pa-presentation') ?? false,
            inside: section === null ? [] : [...section.querySelectorAll('.pd-section')].map(name),
            within: name(section?.parentElement?.closest('.pa-presentation'))
        };
    });
    const hidden = slides.filter(slide => !shown(slide)).flatMap(slide => [...slide.querySelectorAll('.pd-figure.pa-referent[id]')].map(figure => ({ id: figure.id, slide: name(slide) })))[0];
    const region = document.querySelector('.pd-book > .pd-container:has(> .pa-page.pa-open:not(.pa-cover))');
    const present = presentations.find(shown) ?? null;
    const turns = [...chapter.querySelectorAll('.pa-presentation > .pd-presentation-bar')].find(seen) ?? null;
    const names = [...chapter.querySelectorAll('.pd-presentations')].find(seen) ?? null;
    const open = slides.find(shown) ?? null;
    return {
        head: turns === null ? null : {
            top: box(turns).top,
            marks: [...turns.querySelectorAll('.pd-mark')].map(mark => ({ address: local(mark.querySelector('a')) ?? '', here: mark.classList.contains('pa-here') })),
            groups: [...turns.querySelectorAll('.pd-marks')].map(group => group.children.length),
            arrows: [...turns.children].filter(one => !one.classList.contains('pd-marks')).map(one => local(one)),
            drawn: [...turns.children].filter(one => !one.classList.contains('pd-marks')).map(one => one.textContent),
            nested: turns.querySelectorAll('a a').length,
            slides: present === null ? 0 : present.querySelectorAll('.pa-slide').length,
            inside: present === null ? 0 : [...present.querySelectorAll('.pd-section')].filter(section => section.parentElement.closest('.pd-section') === present).length
        },
        names: names === null ? null : {
            box: box(names),
            title: box(chapter.querySelector('.pd-title')),
            chapter: box(chapter),
            each: [...names.children].map(one => ({ address: local(one.querySelector('a')) ?? '', here: one.classList.contains('pa-here') }))
        },
        figure: open === null || open.querySelector('.pd-figure') === null ? null : box(open.querySelector('.pd-figure')).top,
        drawn: present === null ? [] : [...present.querySelectorAll('.pd-heading')].filter(one => seen(one) && one.getBoundingClientRect().width > 1).map(one => ({ id: one.id, top: box(one).top })),
        headings: present === null ? 0 : present.querySelectorAll('.pd-heading').length,
        scrolled: Math.round(scrollY),
        address: location.hash,
        place: window.openPlace(),
        entries: history.length,
        sections: sections.length,
        presentations: presentations.map(name),
        firsts: presentations.map(presentation => name(presentation.querySelector('.pa-slide'))),
        shown: presentations.filter(shown).map(name),
        showing: slides.filter(shown).map(name),
        path: sections.filter(shown).map(name),
        above: [...chapter.children].filter(one => !one.classList.contains('pd-section') && shown(one)).length,
        here: rows.filter(row => row.here).map(row => row.address),
        marks: rows.filter(row => row.shown).at(-1)?.address ?? '',
        turns: [...catalogue.querySelectorAll('.pd-turns > *')].map(turn => local(turn)),
        rows,
        hidden: hidden ?? null,
        region: region !== null,
        high: document.documentElement.scrollHeight
    };
});
const calm = async () => {
    await settle(300);
    for (let round = 0; round < 3; round += 1)
        await page.evaluate(() => new Promise(done => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(done)), 0)));
    return measure();
};
const press = async selector => {
    await page.evaluate(found => document.querySelector(found)?.click(), selector);
    return calm();
};
const go = async address => {
    await followLink(page, address);
    return calm();
};
const follow = address => page.evaluate(address => new Promise(done => {
    const link = ['.pd-mark', '.pd-paragraph'].flatMap(kind => [...document.querySelectorAll(`.pa-page.pa-open ${kind} a[href]`)]).find(link => new URL(link.href).hash === address && link.checkVisibility({ visibilityProperty: true }));
    const heading = document.getElementById(address.slice(1));
    const slide = heading.closest('.pa-slide');
    const { visibility, display } = getComputedStyle(slide);
    const seen = { visibility, display, faded: false, from: Math.round(scrollY) };
    slide.addEventListener('transitionrun', event => { seen.faded ||= event.target === slide && event.propertyName === 'opacity'; });
    link.click();
    setTimeout(() => {
        const { top } = heading.getBoundingClientRect();
        done({ ...seen, opened: getComputedStyle(slide).visibility, address: location.hash, place: window.openPlace(), to: Math.round(scrollY), top: Math.round(top), high: innerHeight });
    }, 1000);
}), address);
const row = address => `.pd-section-catalogue a[href$="${address}"]`;
const line = () => page.evaluate(() => {
    const presentation = document.querySelector('.pa-page.pa-open .pa-presentation.pa-shown');
    const controls = [...presentation.querySelector(':scope > .pd-presentation-bar').children].map(control => control.getBoundingClientRect());
    const titles = [...presentation.querySelectorAll('.pa-slide .pd-heading')].map(heading => {
        const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT, node => node.parentElement.closest('.pd-interactives') === null ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT);
        const range = new Range();
        let end = 0;
        while (walker.nextNode()) {
            range.selectNode(walker.currentNode);
            end = Math.max(end, range.getBoundingClientRect().right);
        }
        return { name: heading.id, end: Math.round(end) };
    });
    return {
        ...titles.sort((title, other) => other.end - title.end)[0],
        controls: [Math.round(controls[0].left), Math.round(controls.at(-1).right)],
        fold: Math.round(presentation.querySelector('.pa-slide.pa-open .pd-figure .pd-fold-interactive').getBoundingClientRect().left),
    };
});
const frames = () => page.evaluate(() => {
    const presentation = document.querySelector('.pa-page.pa-open .pa-presentation.pa-shown');
    const chapter = presentation.closest('.pd-chapter').getBoundingClientRect().top;
    const textOf = element => { const range = new Range(); range.selectNodeContents(element); return range.getBoundingClientRect(); };
    return [...presentation.querySelectorAll('.pa-slide')].map(slide => {
        const figure = slide.querySelector('.pd-figure').getBoundingClientRect();
        const words = [...slide.querySelectorAll('.pd-paragraph')].find(paragraph => paragraph.getBoundingClientRect().height > 0).getBoundingClientRect();
        const caption = slide.querySelector('.pd-caption').getBoundingClientRect();
        const plate = slide.querySelector('.pd-diagram > .pd-plate');
        const art = plate === null ? null : textOf(plate.querySelector('.pd-art'));
        return {
            slide: slide.querySelector('.pd-heading').id,
            frame: Math.round((figure.bottom - slide.getBoundingClientRect().top) * 10) / 10,
            words: Math.round((words.top - chapter) * 10) / 10,
            whole: caption.bottom <= figure.bottom && (art === null || art.bottom <= caption.top && art.right <= plate.getBoundingClientRect().right),
        };
    });
});
const tip = address => page.evaluate(address => {
    const mark = document.querySelector(`.pa-presentation.pa-shown .pd-mark > a[href$="${address}"]`).parentElement;
    const { top, bottom } = mark.querySelector('.pd-tip').getBoundingClientRect();
    return {
        seen: [...document.querySelectorAll('.pa-presentation.pa-shown .pd-tip')].filter(tip => tip.closest('.pd-mark') !== null && Number(getComputedStyle(tip).opacity) > .9).map(tip => tip.textContent).join(),
        name: mark.querySelector('a').textContent,
        below: top >= mark.getBoundingClientRect().bottom && bottom <= innerHeight,
        high: document.documentElement.scrollHeight,
        scrolled: Math.round(scrollY),
    };
}, address);
const typeKey = async (...keys) => {
    for (const key of keys) await page.keyboard.press(key);
    await settle(1000);
    return page.evaluate(() => {
        const open = [...document.querySelectorAll('.pa-page.pa-open .pa-slide')].filter(slide => slide.checkVisibility({ visibilityProperty: true }));
        return {
            showing: open.map(slide => slide.querySelector('.pd-heading').id).join(),
            address: location.hash,
            place: window.openPlace(),
            tab: document.querySelector('.pd-illustrator-bar > .pd-file-tab[aria-pressed="true"]').textContent.replace(/[^\w.]/gu, ''),
            visited: history.length,
            scrolled: Math.round(scrollY),
        };
    });
};
const clickAt = async selector => {
    const [x, y] = await page.evaluate(selector => {
        const { left, top, width, height } = [...document.querySelectorAll(selector)].find(element => element.checkVisibility({ visibilityProperty: true })).getBoundingClientRect();
        return [left + width / 2, top + Math.min(height / 2, 200)];
    }, selector);
    await page.mouse.click(x, y);
    await settle(900);
};
const fadeOf = async act => {
    await page.evaluate(() => {
        window.faded = [];
        for (const slide of document.querySelectorAll('.pa-page.pa-open .pa-slide')) slide.addEventListener('transitionrun', event => { if (event.target === slide && event.propertyName === 'opacity') window.faded.push(slide.querySelector('.pd-heading').id); });
    });
    const seen = await act();
    return { ...seen, faded: (await page.evaluate(() => window.faded)).includes(seen.showing) };
};

const diagrams = async () => {
    await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(tab => tab.textContent.includes('abstraction')).click());
    await settle(700);
    return page.evaluate(() => [...document.querySelectorAll('.pd-illustrator .pd-drawn.pa-shown .pd-plates > .pd-plate')].map(plate => plate.dataset.diagram));
};
const clickOn = async name => {
    await page.evaluate(name => document.querySelector(`.pd-illustrator .pd-drawn.pa-shown .pd-plates > .pd-plate[data-diagram="${name}"]`).click(), name);
    await settle(1200);
    return page.evaluate(name => {
        const plate = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate')].find(plate => plate.dataset.diagram === name);
        const { top, bottom } = plate.parentElement.getBoundingClientRect();
        return { name, seen: plate.checkVisibility({ visibilityProperty: true }), scrolled: Math.round(scrollY), top: Math.round(top), bottom: Math.round(bottom), high: innerHeight };
    }, name);
};

try {
    const first = await measure();
    const [one, two] = first.presentations;
    check('at the address of its chapter, a chapter shows the first of its Presentations, and that Presentation shows its first section alone', first.presentations.length >= 2 && first.shown.join() === one && first.showing.join() === first.firsts[0], { presentations: first.presentations, shown: first.shown, showing: first.showing });
    check('and the writing of the chapter above its Presentations is shown', first.above > 0, { above: first.above });
    check('the chapter stands directly in its region of the book, with no layer of the Presentation around it', first.region, { region: first.region });
    check('the Section Catalogue marks the section that is shown', first.here.join() === first.marks, { here: first.here, marks: first.marks });

    const second = await press(row(`#${two}`));
    check('a click on another Presentation in the Section Catalogue shows it in place of the first, at its first section', second.shown.join() === two && second.showing.join() === first.firsts[1] && second.place === `#${two}`, { shown: second.shown, showing: second.showing, place: second.place });
    check('and the writing of the chapter above its Presentations stays', second.above === first.above, { above: second.above, was: first.above });
    check('and the Section Catalogue marks the section that is shown then', second.here.join() === second.marks && second.marks !== first.marks, { here: second.here, marks: second.marks });

    const single = first.rows.filter(each => each.within === two && each.slide);
    const chosen = single[2];
    const at = first.rows.findIndex(each => each.address === chosen.address);
    const third = await press(row(chosen.address));
    check('a click on a section in the Section Catalogue shows that section alone', third.showing.join() === chosen.address.slice(1) && third.path.join() === [two, chosen.address.slice(1)].join() && third.place === chosen.address, { showing: third.showing, path: third.path, place: third.place });
    check('the Section Catalogue marks that section, and its arrows lead to the sections before and after it', third.here.join() === chosen.address && third.turns.join() === [first.rows[at - 1].address, first.rows[at + 1].address].join(), { here: third.here, turns: third.turns });

    const before = await press(`.pd-section-catalogue .pd-turns a[href$="${first.rows[at - 1].address}"]`);
    check('an arrow of the Section Catalogue shows the section before', before.place === first.rows[at - 1].address && before.here.join() === first.rows[at - 1].address && before.showing.length === 1, { place: before.place, here: before.here, showing: before.showing });

    const moves = [first, second, third, before];
    check('at every section, in every one of these moves, the address names the chapter and the history of the browser gains no entry', moves.every(({ address, entries }) => address === '#books' && entries === first.entries), moves.map(({ address, place, entries }) => [address, place, entries]));

    const outer = first.rows.find(each => each.within === two && !each.presents && each.inside.length > 1);
    const opened = await press(row(outer.address));
    check('a section that has sections inside it shows the first of them, under its own heading', opened.path.join() === [two, outer.address.slice(1), outer.inside[0]].join() && opened.showing.join() === outer.inside[0], { path: opened.path, showing: opened.showing });

    const inner = await go(`#${outer.inside[1]}`);
    check('the address of a section inside it shows that one in place of the first', inner.path.join() === [two, outer.address.slice(1), outer.inside[1]].join() && inner.showing.join() === outer.inside[1], { path: inner.path, showing: inner.showing });
    check('and the Section Catalogue marks the section that contains it', inner.here.join() === outer.address, { here: inner.here });

    const figure = await go(`#${inner.hidden?.id}`);
    const seen = await page.evaluate(id => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box !== undefined && box.bottom > box.top && box.top < innerHeight && box.bottom > 0;
    }, inner.hidden?.id ?? '');
    check('the address of a figure shows the section that contains the figure, with the figure on the screen', inner.hidden !== null && figure.showing.join() === inner.hidden.slide && seen, { figure: inner.hidden, showing: figure.showing, seen });

    const again = await press('.pd-section-catalogue .pd-catalogue-group a');
    check('a click on the name of the chapter shows the first Presentation at its first section again', again.shown.join() === one && again.showing.join() === first.firsts[0] && again.high === first.high, { shown: again.shown, showing: again.showing, high: again.high, was: first.high });

    const whole = await go(`#${two}`);
    const marks = whole.head?.marks ?? [];
    check('the head of a Presentation has one mark for each section that is shown alone, in a group for each section directly inside the Presentation, and it marks the open one', whole.head !== null && marks.length === whole.head.slides && marks.length > 2 && whole.head.groups.length === whole.head.inside && whole.head.groups.reduce((sum, count) => sum + count, 0) === marks.length && marks.filter(mark => mark.here).map(mark => mark.address).join() === `#${whole.showing[0]}`, { marks: marks.length, slides: whole.head?.slides, groups: whole.head?.groups, here: marks.filter(mark => mark.here), showing: whole.showing });
    check('the heading of the open section is the name in the head, on the line of the marks, and no other heading of the Presentation is drawn', whole.drawn.length === 1 && whole.drawn[0].id === whole.showing[0] && whole.drawn[0].top === whole.head?.top, { drawn: whole.drawn, head: whole.head?.top });
    check('the first section has no section before it, and its other arrow leads to the second', whole.head?.arrows.join() === [null, marks[1]?.address].join(), { arrows: whole.head?.arrows });

    const mark = address => `.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark > a[href$="${address}"]`;
    const sizes = [];
    let last = whole;
    for (const each of marks) {
        const at = await press(mark(each.address));
        last = at;
        sizes.push({ address: each.address, showing: at.showing.join(), high: at.high, figure: at.figure, scrolled: at.scrolled });
    }
    check('a click on a mark shows its section alone', sizes.every(size => `#${size.showing}` === size.address), sizes.map(size => [size.address, size.showing]));
    check('at every section of a Presentation the page is as long, the figure starts at the same place, and the page has not moved', new Set(sizes.map(size => size.high)).size === 1 && new Set(sizes.map(size => size.figure)).size === 1 && sizes.every(size => size.figure !== null && size.scrolled === 0), { high: [...new Set(sizes.map(size => size.high))], figure: [...new Set(sizes.map(size => size.figure))], scrolled: [...new Set(sizes.map(size => size.scrolled))] });

    check('after a click on every mark, each arrow of the head is drawn once, no link stands inside a link, and the last section has no section after it', last.head?.drawn.join() === '◁,▷' && last.head?.nested === 0 && last.head?.arrows.join() === [marks.at(-2)?.address, null].join(), { drawn: last.head?.drawn, nested: last.head?.nested, arrows: last.head?.arrows });

    const middle = await press(mark(marks[2].address));
    check('the arrows of the head lead to the sections before and after the open one', middle.head?.arrows.join() === [marks[1].address, marks[3]?.address ?? null].join(), { arrows: middle.head?.arrows });
    const after = await press(`.pa-presentation.pa-shown > .pd-presentation-bar > a[href$="${marks[1].address}"]`);
    check('a click on the arrow before shows the section before', after.showing.join() === marks[1].address.slice(1) && after.head?.marks.filter(each => each.here).map(each => each.address).join() === marks[1].address, { showing: after.showing });

    const faded = await follow(marks[2].address);
    check('a section that is not open is hidden and keeps its room, and a turn to it fades it in', faded.visibility === 'hidden' && faded.display !== 'none' && faded.faded && faded.opened === 'visible' && faded.place === marks[2].address && faded.to === faded.from, faded);
    await go('#designs');
    await go(`#${two}`);
    const revisited = await follow(marks[2].address);
    check('and it fades in again after a visit to another chapter', revisited.faded && revisited.opened === 'visible' && revisited.place === marks[2].address, revisited);
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    const plain = await follow(marks[1].address);
    await page.emulateMediaFeatures([]);
    check('for a person who asks for less motion, a turn shows the section and does not fade it in', !plain.faded && plain.opened === 'visible' && plain.place === marks[1].address, plain);

    const named = after.names;
    check('the names of the Presentations of a chapter stand on the line of its title, at the end of the line, and the shown one is marked', named !== null && named.each.map(each => each.address).join() === first.presentations.map(each => `#${each}`).join() && named.each.filter(each => each.here).map(each => each.address).join() === `#${two}` && named.box.top >= named.title.top && named.box.bottom <= named.title.bottom + 1 && named.box.right === named.chapter.right, named);
    const other = await press(`.pd-presentations a[href$="#${one}"]`);
    check('a click on the name of another Presentation shows it at its first section', other.shown.join() === one && other.showing.join() === first.firsts[0] && other.names?.each.filter(each => each.here).map(each => each.address).join() === `#${one}`, { shown: other.shown, showing: other.showing });

    const order = first.rows.filter(each => each.within === one).flatMap(each => each.slide ? [each.address.slice(1)] : each.inside);
    await arrive(page, `${library}public-design/#${one}`);
    const start = await typeKey();
    const right = await fadeOf(() => typeKey('ArrowRight'));
    const left = await typeKey('ArrowLeft');
    check('the right arrow key shows the next section of the Presentation and the left arrow key the one before, as the arrows of its head do, and the tab of the Illustrator stays', right.showing === order[1] && right.place === `#${order[1]}` && right.faded && right.visited === start.visited && left.showing === order[0] && right.tab === start.tab && left.tab === start.tab && right.scrolled === 0, { order: order.slice(0, 3), start, right, left });
    const stopped = await typeKey('ArrowLeft');
    check('at the first section the left arrow key does nothing', JSON.stringify(stopped) === JSON.stringify(left), { left, stopped });
    const twice = await typeKey('ArrowRight', 'ArrowRight');
    check('two presses in quick succession go two sections', twice.showing === order[2], { twice, expected: order[2] });
    await go(`#${order.at(-1)}`);
    const ending = await typeKey();
    const beyond = await typeKey('ArrowRight');
    check('at the last section the right arrow key does nothing, and it does not go to the other Presentation', ending.showing === order.at(-1) && JSON.stringify(beyond) === JSON.stringify(ending), { ending, beyond });

    await go(`#${order[1]}`);
    await clickAt('.pd-illustrator-bar > .pd-file-tab[aria-pressed="true"]');
    const resting = await typeKey();
    const tabbed = await typeKey('ArrowRight');
    const untabbed = await typeKey('ArrowLeft');
    check('after a click on a tab of the Illustrator the arrow keys change its tab, and the section stays', tabbed.tab !== resting.tab && untabbed.tab === resting.tab && tabbed.showing === resting.showing && untabbed.showing === resting.showing, { resting, tabbed, untabbed });
    await clickAt(`.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark > a[href$="#${order[2]}"]`);
    const marked = await typeKey('ArrowRight');
    check('and after a click on a mark they turn the sections again', marked.showing === order[3] && marked.tab === resting.tab, { marked, expected: order[3] });
    await diagrams();
    await clickAt('.pd-illustrator .pd-drawn.pa-shown .pd-plates > .pd-plate:nth-child(2)');
    const led = await typeKey();
    const next = await typeKey('ArrowRight');
    const slides = await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pa-presentation.pa-shown .pa-slide .pd-heading')].map(heading => heading.id));
    check('after a click on a figure in the Illustrator the right arrow key shows the section after the one that opened, and the tab stays', led.showing !== marked.showing && next.showing === slides[slides.indexOf(led.showing) + 1] && next.tab === led.tab, { led, next });

    await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph .pd-canonical-interactive')].find(interactive => interactive.closest('.pd-paragraph').checkVisibility({ visibilityProperty: true })).click());
    await settle(700);
    await page.keyboard.type('A thought');
    const writing = await typeKey();
    const typed = await typeKey('ArrowLeft', 'ArrowRight', 'ArrowLeft');
    const field = await page.evaluate(() => ({ in: document.activeElement.tagName, at: document.activeElement.selectionStart }));
    check('in a note an arrow key moves the caret, and the section and the tab stay', field.in === 'TEXTAREA' && field.at === 8 && JSON.stringify(typed) === JSON.stringify(writing), { writing, typed, field });

    await go(`#${two}`);
    const [pointed, reached] = [marks[1].address, marks[2].address];
    const untouched = await tip(pointed);
    const { x, y } = await page.evaluate(address => { const { left, top, width, height } = document.querySelector(`.pa-presentation.pa-shown .pd-mark > a[href$="${address}"]`).getBoundingClientRect(); return { x: left + width / 2, y: top + height / 2 }; }, pointed);
    await page.mouse.move(x, y);
    await settle(900);
    const hovered = await tip(pointed);
    await page.mouse.move(700, 700);
    await settle(300);
    await page.evaluate(address => document.querySelector(`.pa-presentation.pa-shown .pd-mark > a[href$="${address}"]`).focus({ preventScroll: true }), pointed);
    await page.keyboard.press('Tab');
    await settle(900);
    const tabbedTo = await tip(reached);
    await page.evaluate(() => document.activeElement.blur());
    check('pointing at a mark, or reaching it with Tab, shows the name of its section under the mark, and nothing else moves', untouched.seen === '' && hovered.seen === hovered.name && hovered.name !== '' && hovered.below && tabbedTo.seen === tabbedTo.name && tabbedTo.name !== hovered.name && hovered.high === untouched.high && tabbedTo.high === untouched.high && hovered.scrolled === untouched.scrolled, { untouched, hovered, tabbedTo });

    const lines = [];
    const sizesOf = [];
    for (const [width, height, root = ''] of [[660, 900], [744, 1133], [820, 1180], [1024, 768], [1180, 820], [1280, 720], [1536, 826], [1920, 1080], [1536, 826, '20px']]) {
        await page.setViewport({ width, height });
        await page.evaluate(root => { document.documentElement.style.fontSize = root; }, root);
        const both = [];
        for (const presentation of first.presentations) {
            await go(`#${presentation}`);
            lines.push({ width, presentation, ...await line() });
            both.push(...await frames());
        }
        const [{ frame, words }] = both;
        sizesOf.push({ width, root, frame, words, others: both.filter(each => Math.abs(each.frame - frame) > .5 || Math.abs(each.words - words) > .5), cut: both.filter(each => !each.whole).map(each => each.slide) });
    }
    await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
    check('at every width and with larger text, the figure of every section in both Presentations is as tall as the figure of the first section, and the words under it start at the same place', sizesOf.every(({ others }) => others.length === 0), sizesOf);
    check('and the whole figure is inside its frame, with nothing cut off', sizesOf.every(({ cut }) => cut.length === 0), sizesOf.map(({ width, root, cut }) => ({ width, root, cut })));
    check('on a laptop and on a tablet, the longest title of a Presentation ends before the first control of its head, and the last control ends before the fold interactive of the figure', lines.every(({ end, controls: [start, last], fold }) => end + 12 <= start && last <= fold), lines);

    await page.setViewport({ width: 1540, height: 884 });
    const clicked = [];
    for (const name of await diagrams()) clicked.push(await clickOn(name));
    check('a click on a Diagram in the Illustrator shows its section, with the whole Diagram on the screen, and the page has not moved', clicked.length > 1 && clicked.every(({ seen, scrolled, top, bottom, high }) => seen && scrolled === 0 && top >= 0 && bottom <= high), clicked);
    await arrive(page, `${library}public-design/#manuals`);
    const below = await clickOn((await diagrams()).at(-1));
    check('in a chapter with no Presentation, a click on a Diagram that is below the screen scrolls the page to it', below.scrolled > 0 && below.top >= 0 && below.top < below.high / 2, below);

    await page.setViewport({ width: 390, height: 844 });
    await arrive(page, `${library}public-design/#${two}`);
    const narrow = await measure();
    check('in a narrow window with a mouse, a chapter has the form that it has on a phone', narrow.path.length === narrow.sections && narrow.shown.length === narrow.presentations.length && narrow.head === null && narrow.names === null && narrow.drawn.length === narrow.headings, { shown: narrow.path.length, sections: narrow.sections, head: narrow.head, names: narrow.names, drawn: narrow.drawn.length, headings: narrow.headings });

    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await arrive(page, `${library}public-design/#${two}`);
    const phone = await measure();
    check('on a phone, a chapter shows every Presentation and every section down the page', phone.path.length === phone.sections && phone.shown.length === phone.presentations.length, { shown: phone.path.length, sections: phone.sections });
    check('and on a phone it shows no head and no names, and every heading is drawn', phone.head === null && phone.names === null && phone.headings > 1 && phone.drawn.length === phone.headings, { head: phone.head, names: phone.names, drawn: phone.drawn.length, headings: phone.headings });
    const linked = await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph a[href]')].filter(link => link.checkVisibility({ visibilityProperty: true })).map(link => new URL(link.href).hash).find(hash => hash !== '' && document.getElementById(hash.slice(1))?.closest('.pa-slide') != null));
    const scrolled = await follow(linked);
    check('on a phone, every section is drawn, and a link in the words scrolls to its section', scrolled.visibility === 'visible' && !scrolled.faded && scrolled.place === linked && scrolled.to !== scrolled.from && scrolled.top >= 0 && scrolled.top < scrolled.high / 2, scrolled);
} finally {
    await page.setViewport({ width: 1540, height: 884 }).catch(() => undefined);
    report();
    await browser.close();
}
