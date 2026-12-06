import { About, Author, Chapter, Subject, Title } from '@dna-platform/public';
import { Cover, Tagline } from '../../.reference/4-the-faces~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Title>[[ Philosophy ]]</Title>
        <Author>*[[ Doug ]]( Our Team )</Author>
        <Subject>**[[ Inexplicable Phenomena ]]</Subject>
        <About>[[ Philosophy ]]</About>
        <Tagline>The catalogue of philosophy.</Tagline>
    </Chapter>
);
