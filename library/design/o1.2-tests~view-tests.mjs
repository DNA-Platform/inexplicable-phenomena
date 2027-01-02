import { laptop, phone, tablet, testViews } from '../reference/2.4.8-on-tests~photographs.mjs';

const books = 'public-design/#books';
const regions = { the: 'the caption of the first figure of the open chapter', at: '.pa-page.pa-open .pd-wireframe .pd-caption > [aria-hidden="false"]', words: null };
const first = { the: 'the first paragraph of the open chapter', at: '.pa-page.pa-open .pd-paragraph:not(.pa-parenthetical)', words: 6 };

await testViews(import.meta.url, 'the views of the design book', {
    'the cover': [laptop, 'public-design/', async () => undefined],
    'the contents': [laptop, 'public-design/#table-of-contents', async () => undefined],
    'a chapter of words': [laptop, 'public-design/#libraries', async () => undefined],
    'a chapter of figures': [laptop, books, async () => undefined],
    'the title, pointed at': [laptop, books, async see => see.over('Books', 'title')],
    'a figure, pointed at': [laptop, books, async see => see.over(regions)],
    'a figure, folded and bookmarked': [laptop, books, async see => {
        await see.over(regions);
        await see.press('Bookmark');
        await see.press('Fold');
        await see.away();
    }],
    'a paragraph, pointed at': [laptop, books, async see => see.over(first)],
    'a paragraph, highlighted': [laptop, books, async see => {
        await see.drag(first);
        await see.away();
    }],
    'a paragraph, with a note open': [laptop, books, async see => {
        await see.over(first);
        await see.press('Write a note');
        await see.type('A thought about this.');
        await see.rest();
        await see.over(first);
    }],
    'a paragraph, held for its summary': [laptop, books, async see => {
        await see.over(first);
        await see.hold('Hold for summary');
    }],
    'every figure folded': [laptop, books, async see => {
        await see.over('Books', 'title');
        await see.press('Fold every figure beneath');
        await see.away();
    }],
    'the abstractions, in the Illustrator': [laptop, books, async see => {
        await see.press('abstraction.txt');
        await see.away();
    }],
    'the illustrations, in the light': [laptop, books, async see => {
        await see.press('light illustrations');
        await see.away();
    }],
    'the Illustrator, over the words': [laptop, books, async see => {
        await see.press('slide the illustrator over the words');
        await see.away();
    }],
    'on a tablet, a chapter of figures': [tablet, books, async () => undefined],
    'on a tablet, a chapter of words': [tablet, 'public-design/#libraries', async () => undefined],
    'on a phone, the cover': [phone, 'public-design/', async () => undefined],
    'on a phone, a chapter of figures': [phone, books, async () => undefined],
    'on a phone, a chapter of words': [phone, 'public-design/#libraries', async () => undefined],
});
