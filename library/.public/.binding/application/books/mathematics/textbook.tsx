import { $ } from '@dna-platform/chemistry';
import { opened } from '../../opened';
import $Book from '../../../../../mathematics/.textbook/.book';
import { chapter as Cover } from '../../../../../mathematics/.textbook/.cover';
import { chapter as Synopsis } from '../../../../../mathematics/.textbook/.synopsis';
import { chapter as Table } from '../../../../../mathematics/.textbook/.table';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
