import { About, Author, Autobiography, Subject, Title } from '@dna-platform/public';
import { Chapter } from '../../reference/1-on-chapters~code.tsx';
import { Cover, Tagline } from '../../reference/1.2-on-covers~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Autobiography />
        <Title>[[ .Doug ]]( Public Identity )</Title>
        <Author>*[[ Doug ]]( Public Identity )</Author>
        <Subject>**[[ Inexplicable Phenomena ]]</Subject>
        <About>[[ Public Identity ]]</About>
        <Tagline>The people who work on inexplicable phenomena.</Tagline>
    </Chapter>
);
