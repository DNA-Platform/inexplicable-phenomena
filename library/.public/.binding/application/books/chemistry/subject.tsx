import { $ } from '@dna-platform/chemistry';
import { opened } from '../../opened';
import $Book from '../../../../../chemistry/.subject/.book';
import { chapter as Cover } from '../../../../../chemistry/.subject/.cover';
import { chapter as Synopsis } from '../../../../../chemistry/.subject/.synopsis';
import { chapter as Table } from '../../../../../chemistry/.subject/.table';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
