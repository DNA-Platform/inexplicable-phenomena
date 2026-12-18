import { $ } from '@dna-platform/chemistry';
import { opened } from '../../opened';
import $Book from '../../../../../identity/.subject/.book';
import { chapter as Cover } from '../../../../../identity/.subject/.cover';
import { chapter as Synopsis } from '../../../../../identity/.subject/.synopsis';
import { chapter as Table } from '../../../../../identity/.subject/.table';
import { chapter as MyDedication0 } from '../../../../../identity/.subject/0-my-dedication';
import { chapter as MySignature1 } from '../../../../../identity/.subject/1-my-signature';
import { chapter as MyVoice2 } from '../../../../../identity/.subject/2-my-voice';
import { chapter as MySenseOfOrganization3 } from '../../../../../identity/.subject/3-my-sense-of-organization';
import { chapter as MySemantics4 } from '../../../../../identity/.subject/4-my-semantics';
import { chapter as MySenseOfAesthetics5 } from '../../../../../identity/.subject/5-my-sense-of-aesthetics';
import { chapter as Vision6 } from '../../../../../identity/.subject/6-vision';
import { chapter as MyLexicon7 } from '../../../../../identity/.subject/7-my-lexicon';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {MyDedication0()}
        {MySignature1()}
        {MyVoice2()}
        {MySenseOfOrganization3()}
        {MySemantics4()}
        {MySenseOfAesthetics5()}
        {Vision6()}
        {MyLexicon7()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
