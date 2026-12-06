import { Author, Chapter, Subject, Title } from '@dna-platform/public';
import { Cover, Tagline } from '../../.reference/4-the-faces~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Title>[[ Principia Veritatem Identificandi ]]( Mathematical Principles )</Title>
        <Author>*[[ Doug ]]( Our Team )</Author>
        <Subject>**[[ Mathematics ]]</Subject>
        <Tagline>The principles of mathematics, its results stated and proved.</Tagline>
    </Chapter>
);
