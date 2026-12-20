import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Listings ]]
            <Subtitle>Which Show a Chapter's Files</Subtitle>
        </Title>
        <Code
            identifier="chapter"
            type=".tsx"
        />
        <Paragraph>
            A Listing shows the files a <Means>$[[ Chapter ]]( ./On Chapters )</Means> keeps beside it, each appended to the Chapter, as above. Its bar names the files and holds the <Means>$[[ Switches ]]( ./On Switches )</Means> that change how the code reads. A file that a code block already shows in the words is not listed again.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="chapter"
            type=".tsx"
        >
            ![[ chapter.tsx ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
