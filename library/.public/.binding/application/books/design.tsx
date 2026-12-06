import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../.design/.book';
import { chapter as Cover } from '../../../../.design/.cover';
import { chapter as Synopsis } from '../../../../.design/.synopsis';
import { chapter as Table } from '../../../../.design/.table';
import { chapter as TheTopPage1 } from '../../../../.design/1-the-top-page';
import { chapter as TheManualsPage2 } from '../../../../.design/2-the-manuals-page';
import { chapter as TheProjectsPage3 } from '../../../../.design/3-the-projects-page';
import { chapter as TheSketchsTools4 } from '../../../../.design/4-the-sketchs-tools';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheTopPage1()}
        {TheManualsPage2()}
        {TheProjectsPage3()}
        {TheSketchsTools4()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
