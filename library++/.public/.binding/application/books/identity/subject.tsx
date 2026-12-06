import { $ } from '@dna-platform/chemistry';
import { opened } from '../../opened';
import $Book from '../../../../../identity/.subject/.book';
import { chapter as Cover } from '../../../../../identity/.subject/.cover';
import { chapter as Synopsis } from '../../../../../identity/.subject/.synopsis';
import { chapter as Table } from '../../../../../identity/.subject/.table';
import { chapter as TheSignature1 } from '../../../../../identity/.subject/1-the-signature';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheSignature1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
