import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../design/.book';
import { chapter as Cover } from '../../../../design/.cover';
import { chapter as Synopsis } from '../../../../design/.synopsis';
import { chapter as Table } from '../../../../design/.table';
import { chapter as TheClassHierarchy1 } from '../../../../design/1-the-class-hierarchy';
import { chapter as TheBook } from '../../../../design/1.1-the-book';
import { chapter as TheDesign } from '../../../../design/1.2-the-design';
import { chapter as TheManual } from '../../../../design/1.3-the-manual';
import { chapter as TheLibrary } from '../../../../design/1.4-the-library';
import { chapter as TheBiography } from '../../../../design/1.5-the-biography';
import { chapter as OnReferenceManuals2 } from '../../../../design/2-on-reference-manuals';
import { chapter as TheManualsParts } from '../../../../design/2.1-the-manuals-parts';
import { chapter as TheManualsQuestions } from '../../../../design/2.2-the-manuals-questions';
import { chapter as TheToolsOfThisBooko1 } from '../../../../design/o1-the-tools-of-this-book';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheClassHierarchy1()}
        {TheBook()}
        {TheDesign()}
        {TheManual()}
        {TheLibrary()}
        {TheBiography()}
        {OnReferenceManuals2()}
        {TheManualsParts()}
        {TheManualsQuestions()}
        {TheToolsOfThisBooko1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
