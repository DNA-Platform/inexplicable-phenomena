import { Author, Chapter, Subject, Title } from '@dna-platform/public';
import { Cover, Tagline } from './4-the-faces~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Title>[[ Subjective Reference ]]( Our Reference )</Title>
        <Author>*[[ Doug ]]( Our Team )</Author>
        <Subject>**[[ Inexplicable Phenomena ]]</Subject>
        <Tagline>The least a library needs to bind.</Tagline>
    </Chapter>
);
