import { About, Author, Subject, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Cover, Tagline, TitleLine } from '../reference/1.2-on-covers~code.tsx';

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
