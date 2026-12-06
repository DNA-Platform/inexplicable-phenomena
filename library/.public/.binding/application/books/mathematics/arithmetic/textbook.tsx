import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../mathematics/arithmetic/.textbook/.book';
import { chapter as Cover } from '../../../../../../mathematics/arithmetic/.textbook/.cover';
import { chapter as Synopsis } from '../../../../../../mathematics/arithmetic/.textbook/.synopsis';
import { chapter as Table } from '../../../../../../mathematics/arithmetic/.textbook/.table';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
