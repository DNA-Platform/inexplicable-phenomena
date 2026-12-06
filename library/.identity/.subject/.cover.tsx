import { About, Author, Autobiography, Chapter, Subject, Title } from '@dna-platform/public';
import { Cover, Tagline } from '../../.reference/4-the-faces~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Autobiography />
        <Title>[[ Our Team ]]</Title>
        <Author>*[[ Doug ]]( Our Team )</Author>
        <Subject>**[[ Inexplicable Phenomena ]]</Subject>
        <About>[[ Our Team ]]</About>
        <Tagline>The people who work on inexplicable phenomena.</Tagline>
    </Chapter>
);
