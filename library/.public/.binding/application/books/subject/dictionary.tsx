import { $ } from '@dna-platform/chemistry';
import { opened } from '../../opened';
import $Book from '../../../../../.subject/dictionary/.book';
import { chapter as Cover } from '../../../../../.subject/dictionary/.cover';
import { chapter as Synopsis } from '../../../../../.subject/dictionary/.synopsis';
import { chapter as Table } from '../../../../../.subject/dictionary/.table';
import { chapter as Definition1 } from '../../../../../.subject/dictionary/1-definition';
import { chapter as Dichotomy2 } from '../../../../../.subject/dictionary/2-dichotomy';
import { chapter as Identification3 } from '../../../../../.subject/dictionary/3-identification';
import { chapter as Identity4 } from '../../../../../.subject/dictionary/4-identity';
import { chapter as Individuality5 } from '../../../../../.subject/dictionary/5-individuality';
import { chapter as Object6 } from '../../../../../.subject/dictionary/6-object';
import { chapter as Reference7 } from '../../../../../.subject/dictionary/7-reference';
import { chapter as Referent8 } from '../../../../../.subject/dictionary/8-referent';
import { chapter as Relationship9 } from '../../../../../.subject/dictionary/9-relationship';
import { chapter as Representation10 } from '../../../../../.subject/dictionary/10-representation';
import { chapter as Representative11 } from '../../../../../.subject/dictionary/11-representative';
import { chapter as Subject12 } from '../../../../../.subject/dictionary/12-subject';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Definition1()}
        {Dichotomy2()}
        {Identification3()}
        {Identity4()}
        {Individuality5()}
        {Object6()}
        {Reference7()}
        {Referent8()}
        {Relationship9()}
        {Representation10()}
        {Representative11()}
        {Subject12()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
