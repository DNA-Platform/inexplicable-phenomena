import { About, Author, Autobiography, Chapter, Subject, Title } from '@dna-platform/public';
import { Cover, Tagline } from '../../reference/9-the-faces~code.tsx';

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
