import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Listings ]]
            <Subtitle>The Files of a Chapter</Subtitle>
        </Title>
        <Code
            identifier="chapter"
            type=".tsx"
        />
        <Paragraph>
            A Listing shows the files beside a <Means>$[[ Chapter ]]( ./On Chapters )</Means>, each appended to the Chapter as shown above. The bar of a Listing has a tab for each file and the <Means>$[[ Switches ]]( ./On Switches )</Means> that change how the code is displayed. A file that a code block already shows in the text is not listed again. A file that is Unlisted stands in the resources of its chapter and in no Listing, so the Illustrator shows it only when a reader clicks it there.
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
        <Append
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);
