import { Author, Subject, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Cover, Tagline, TitleLine } from '../reference/1.2-on-covers~code.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Title>
            [[ Inexplicably $Reactive ]]( Chemistry )
            <TitleLine>Inexplicably</TitleLine>
            <TitleLine>$Reactive</TitleLine>
        </Title>
        <Author>*[[ Doug ]]( Public Identity )</Author>
        <Subject>**[[ Inexplicable Phenomena ]]</Subject>
        <Tagline>The reactive framework the library is built on.</Tagline>
    </Chapter>
);
