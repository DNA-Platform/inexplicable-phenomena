import { Author, Subject, Title } from '@dna-platform/public';
import { Chapter } from './1-on-chapters~code.tsx';
import { Cover, Tagline, TitleLine } from './1.2-on-covers~code.tsx';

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
        <Tagline>This library is closed under books.</Tagline>
    </Chapter>
);
