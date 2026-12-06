import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../reference/.book';
import { chapter as Cover } from '../../../../reference/.cover';
import { chapter as Synopsis } from '../../../../reference/.synopsis';
import { chapter as Table } from '../../../../reference/.table';
import { chapter as OnBooks1 } from '../../../../reference/1-on-books';
import { chapter as TheChapter2 } from '../../../../reference/2-the-chapter';
import { chapter as TheSpecialChapters3 } from '../../../../reference/3-the-special-chapters';
import { chapter as TheParts4 } from '../../../../reference/4-the-parts';
import { chapter as TheTools5 } from '../../../../reference/5-the-tools';
import { chapter as TheBook6 } from '../../../../reference/6-the-book';
import { chapter as TheTheme7 } from '../../../../reference/7-the-theme';
import { chapter as TheRunningHeadAndTheByline8 } from '../../../../reference/8-the-running-head-and-the-byline';
import { chapter as TheFaces9 } from '../../../../reference/9-the-faces';
import { chapter as DevelopingTheLibrary10 } from '../../../../reference/10-developing-the-library';
import { chapter as ThePaper11 } from '../../../../reference/11-the-paper';
import { chapter as TheReferenceManual12 } from '../../../../reference/12-the-reference-manual';
import { chapter as TheForm13 } from '../../../../reference/13-the-form';
import { chapter as TheBooks14 } from '../../../../reference/14-the-books';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {OnBooks1()}
        {TheChapter2()}
        {TheSpecialChapters3()}
        {TheParts4()}
        {TheTools5()}
        {TheBook6()}
        {TheTheme7()}
        {TheRunningHeadAndTheByline8()}
        {TheFaces9()}
        {DevelopingTheLibrary10()}
        {ThePaper11()}
        {TheReferenceManual12()}
        {TheForm13()}
        {TheBooks14()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
