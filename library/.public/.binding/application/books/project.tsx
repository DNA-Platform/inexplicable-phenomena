import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../project/.book';
import { chapter as Cover } from '../../../../project/.cover';
import { chapter as Synopsis } from '../../../../project/.synopsis';
import { chapter as Table } from '../../../../project/.table';
import { chapter as TheWorkAhead1 } from '../../../../project/1-the-work-ahead';
import { chapter as TheIllustratedBook2 } from '../../../../project/2-the-illustrated-book';
import { chapter as TheFinalDraft3 } from '../../../../project/3-the-final-draft';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheWorkAhead1()}
        {TheIllustratedBook2()}
        {TheFinalDraft3()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
