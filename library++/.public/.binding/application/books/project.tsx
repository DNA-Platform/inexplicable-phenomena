import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../project/.book';
import { chapter as Cover } from '../../../../project/.cover';
import { chapter as Synopsis } from '../../../../project/.synopsis';
import { chapter as Table } from '../../../../project/.table';
import { chapter as TheSpecification1 } from '../../../../project/1-the-specification';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheSpecification1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
