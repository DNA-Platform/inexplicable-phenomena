import { About, Author, Chapter, Subject, Title } from '@dna-platform/public';
import { Cover, Tagline, TitleLine } from '../reference/9-the-faces~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Title>
            [[ The .Public Library ]]( Public Library )
            <TitleLine>The</TitleLine>
            <TitleLine>.Public</TitleLine>
            <TitleLine>Library</TitleLine>
        </Title>
        <Author>*[[ Doug ]]( Public Identity )</Author>
        <Subject>**[[ Inexplicable Phenomena ]]</Subject>
        <About>[[ Inexplicable Phenomena ]]</About>
        <Tagline>The catalogue of the library, whose subject is itself.</Tagline>
    </Chapter>
);
