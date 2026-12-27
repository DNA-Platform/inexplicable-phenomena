import { Author, Subject, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Cover, Tagline, TitleLine } from '../reference/1.2-on-covers~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Title>
            [[ .Public Design ]]( Public Design )
            <TitleLine>.Public</TitleLine>
            <TitleLine>Design</TitleLine>
        </Title>
        <Author>*[[ Doug ]]( Public Identity )</Author>
        <Subject>**[[ Inexplicable Phenomena ]]</Subject>
        <Tagline>The designs of the library, one chapter each.</Tagline>
    </Chapter>
);
