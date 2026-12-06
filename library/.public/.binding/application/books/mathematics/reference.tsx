import { $ } from '@dna-platform/chemistry';
import { opened } from '../../opened';
import $Book from '../../../../../mathematics/.reference/.book';
import { chapter as Cover } from '../../../../../mathematics/.reference/.cover';
import { chapter as Synopsis } from '../../../../../mathematics/.reference/.synopsis';
import { chapter as Table } from '../../../../../mathematics/.reference/.table';
import { chapter as TheTextbook1 } from '../../../../../mathematics/.reference/1-the-textbook';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheTextbook1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
