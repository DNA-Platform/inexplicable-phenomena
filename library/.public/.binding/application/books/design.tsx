import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../design/.book';
import { chapter as Cover } from '../../../../design/.cover';
import { chapter as Synopsis } from '../../../../design/.synopsis';
import { chapter as Table } from '../../../../design/.table';
import { chapter as Books } from '../../../../design/1.1-books';
import { chapter as Designs } from '../../../../design/1.2-designs';
import { chapter as Manuals } from '../../../../design/1.3-manuals';
import { chapter as Libraries } from '../../../../design/1.4-libraries';
import { chapter as Biographies } from '../../../../design/1.5-biographies';
import { chapter as Appendixo1 } from '../../../../design/o1-appendix';
import { chapter as Files } from '../../../../design/o1.1-files';
import { chapter as Tests } from '../../../../design/o1.2-tests';
import { chapter as Templates } from '../../../../design/o1.3-templates';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Books()}
        {Designs()}
        {Manuals()}
        {Libraries()}
        {Biographies()}
        {Appendixo1()}
        {Files()}
        {Tests()}
        {Templates()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
