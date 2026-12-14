import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../.subject/.book';
import { chapter as Cover } from '../../../../.subject/.cover';
import { chapter as Synopsis } from '../../../../.subject/.synopsis';
import { chapter as Table } from '../../../../.subject/.table';
import { chapter as PublicIdentity1 } from '../../../../.subject/1-public-identity';
import { chapter as PublicReferenceManual2 } from '../../../../.subject/2-public-reference-manual';
import { chapter as PublicProject3 } from '../../../../.subject/3-public-project';
import { chapter as PublicDesigns4 } from '../../../../.subject/4-public-designs';
import { chapter as Public5 } from '../../../../.subject/5-public';
import { chapter as Chemistry6 } from '../../../../.subject/6-chemistry';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {PublicIdentity1()}
        {PublicReferenceManual2()}
        {PublicProject3()}
        {PublicDesigns4()}
        {Public5()}
        {Chemistry6()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
