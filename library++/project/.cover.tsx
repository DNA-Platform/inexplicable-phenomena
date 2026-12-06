import { Author, Chapter, Subject, Title } from '@dna-platform/public';
import { Cover, Tagline, TitleLine } from '../reference/9-the-faces~code.tsx';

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
