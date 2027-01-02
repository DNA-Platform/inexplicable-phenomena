import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';
import { Listing } from '../reference/2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Appendix</Part>
        <Title>
            [[ Files ]]
            <Subtitle>The Files the Illustrations Are Drawn From</Subtitle>
        </Title>
        <Paragraph>
            This chapter holds the files that the whole book uses: every class of the library, captured from the code by a utility of the <Means>$[[ Reference Manual ]]( Public Reference Manual / On Object Models )</Means>, together with the classes that are planned and not yet built. The files that one chapter uses are beside that chapter.
        </Paragraph>
        <ObjectModel />
        <Listing
            identifier="design"
            type=".ts"
        />
        <Append
            identifier="model"
            type=".json"
        >
            ![[ model.json ]]
        </Append>
        <Append
            identifier="design"
            type=".ts"
        >
            ![[ design.ts ]]
        </Append>
    </Chapter>
);
