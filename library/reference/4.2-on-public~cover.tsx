import { About, Author, Autobiography, Subject, Title } from '@dna-platform/public';
import { Chapter } from './1-on-chapters~code.tsx';
import { Cover } from './1.2-on-covers~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Autobiography />
        <Title>[[ The Author that Authors Herself ]]</Title>
        <Author>*[[ The Author that Authors Herself ]]</Author>
        <Subject>**[[ The Library that References Itself ]]</Subject>
        <About>[[ The Author that Authors Herself ]]</About>
    </Chapter>
);
