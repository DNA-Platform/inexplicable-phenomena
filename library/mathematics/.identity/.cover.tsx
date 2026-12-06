import { About, Author, Biography, Chapter, Subject, Title } from '@dna-platform/public';
import { Cover, Tagline } from '../../.reference/4-the-faces~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Biography />
        <Title>[[ Mathematical Identity ]]( Mathematical Identity )</Title>
        <Author>*[[ Doug ]]( Our Team )</Author>
        <Subject>**[[ Mathematics ]]</Subject>
        <About>[[ Mathematical Identity ]]</About>
        <Tagline>Mathematics writes about itself, and about how much closer it has come.</Tagline>
    </Chapter>
);
