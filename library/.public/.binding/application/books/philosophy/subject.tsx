import { $ } from '@dna-platform/chemistry';
import { opened } from '../../opened';
import $Book from '../../../../../philosophy/.subject/.book';
import { chapter as Cover } from '../../../../../philosophy/.subject/.cover';
import { chapter as Synopsis } from '../../../../../philosophy/.subject/.synopsis';
import { chapter as Table } from '../../../../../philosophy/.subject/.table';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
