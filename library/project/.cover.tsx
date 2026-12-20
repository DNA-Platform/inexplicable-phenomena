import { Author, Subject, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Cover, Tagline, TitleLine } from '../reference/1.2-on-covers~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Title>
            [[ The .Public Project ]]( Public Project )
            <TitleLine>The</TitleLine>
            <TitleLine>.Public</TitleLine>
            <TitleLine>Project</TitleLine>
        </Title>
        <Author>*[[ Doug ]]( Public Identity )</Author>
        <Subject>**[[ Inexplicable Phenomena ]]</Subject>
        <Tagline>The sprints of the library, one chapter each.</Tagline>
    </Chapter>
);
