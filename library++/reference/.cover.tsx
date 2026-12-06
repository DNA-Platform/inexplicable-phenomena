import { Author, Chapter, Subject, Title } from '@dna-platform/public';
import { Cover, Tagline, TitleLine } from './9-the-faces~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Title>
            [[ The .Public Reference Manual ]]( Public Reference Manual )
            <TitleLine>The</TitleLine>
            <TitleLine>.Public</TitleLine>
            <TitleLine>Reference</TitleLine>
            <TitleLine>Manual</TitleLine>
        </Title>
        <Author>*[[ Doug ]]( Public Identity )</Author>
        <Subject>**[[ Inexplicable Phenomena ]]</Subject>
        <Tagline>The least a library needs to bind.</Tagline>
    </Chapter>
);
