import { laptop, phone, testViews } from './2.4.8-on-tests~photographs.mjs';

await testViews(import.meta.url, 'the views of the manual', {
    'the cover': [laptop, 'public-reference-manual/', async () => undefined],
    'a book, its contents': [laptop, 'public-reference-manual/#table-of-contents', async () => undefined],
    'a part of the manual': [laptop, 'public-reference-manual/#on-chapters', async () => undefined],
    'a chapter of the manual': [laptop, 'public-reference-manual/#on-interactives', async () => undefined],
    'on a phone, the contents': [phone, 'public-reference-manual/#table-of-contents', async () => undefined],
});
