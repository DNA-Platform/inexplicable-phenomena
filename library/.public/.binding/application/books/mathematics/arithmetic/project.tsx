import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../mathematics/arithmetic/.project/.book';
import { chapter as Cover } from '../../../../../../mathematics/arithmetic/.project/.cover';
import { chapter as Synopsis } from '../../../../../../mathematics/arithmetic/.project/.synopsis';
import { chapter as Table } from '../../../../../../mathematics/arithmetic/.project/.table';
import { chapter as TheNotes1 } from '../../../../../../mathematics/arithmetic/.project/1-the-notes';
import { chapter as ThePapers2 } from '../../../../../../mathematics/arithmetic/.project/2-the-papers';
import { chapter as ThePublications3 } from '../../../../../../mathematics/arithmetic/.project/3-the-publications';
import { chapter as TheArgument4 } from '../../../../../../mathematics/arithmetic/.project/4-the-argument';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheNotes1()}
        {ThePapers2()}
        {ThePublications3()}
        {TheArgument4()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
