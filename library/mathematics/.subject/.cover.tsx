import { About, Author, Chapter, Subject, Title } from '@dna-platform/public';
import { Cover, Tagline } from '../../.reference/4-the-faces~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Title>[[ Subjective Mathematics ]]( Our Math )</Title>
        <Author>*[[ Doug ]]( Our Team )</Author>
        <Subject>**[[ Inexplicable Phenomena ]]</Subject>
        <About>[[ Mathematics ]]</About>
        <Tagline>The catalogue of mathematics.</Tagline>
    </Chapter>
);
