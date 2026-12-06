import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../.reference/.book';
import { chapter as Cover } from '../../../../.reference/.cover';
import { chapter as Synopsis } from '../../../../.reference/.synopsis';
import { chapter as Table } from '../../../../.reference/.table';
import { chapter as TheBook1 } from '../../../../.reference/1-the-book';
import { chapter as TheTheme2 } from '../../../../.reference/2-the-theme';
import { chapter as TheRunningHeadAndTheByline3 } from '../../../../.reference/3-the-running-head-and-the-byline';
import { chapter as TheFaces4 } from '../../../../.reference/4-the-faces';
import { chapter as DevelopingTheLibrary5 } from '../../../../.reference/5-developing-the-library';
import { chapter as ThePaper6 } from '../../../../.reference/6-the-paper';
import { chapter as TheReferenceManual7 } from '../../../../.reference/7-the-reference-manual';
import { chapter as TheBooks8 } from '../../../../.reference/8-the-books';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheBook1()}
        {TheTheme2()}
        {TheRunningHeadAndTheByline3()}
        {TheFaces4()}
        {DevelopingTheLibrary5()}
        {ThePaper6()}
        {TheReferenceManual7()}
        {TheBooks8()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
