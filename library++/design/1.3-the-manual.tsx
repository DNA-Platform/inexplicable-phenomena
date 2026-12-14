import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';
import { Specification } from '../reference/2.4.5-on-specifications~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Class Hierarchy</Part>
        <Title>
            [[ The Manual ]]
            <Subtitle>Parts, Specifications and Code</Subtitle>
        </Title>
        <Hierarchy root="manual/$ReferenceManual" />
        <Paragraph>
            A <Means>$[[ Reference Manual ]]( Public Reference Manual / On Manuals )</Means> is a <Means>$[[ Book ]]( ./The Book )</Means> with Parts. It opens at its first Part, every numbered Chapter stands in one, each Chapter opens with a <Means>$[[ Specification ]]( Public Reference Manual / On Specifications )</Means>, and its Illustrations are Listings, one for every text file beside a Chapter. It keeps everything that reads today and changes only what draws it.
        </Paragraph>
        <Hierarchy root="manual/$PartCover manual/$Fold manual/$Appendix manual/$Specification manual/$Listing" />
        <Paragraph>
            Parts nest, and the model does not know it: a Part says only its name, so a Part's cover writes the Part it stands in and titles the Part it covers, and the Navigator reads the nesting as it reads everything else. The Appendix is every Book's, written here because the Manual has one. Whether a chapter's index belongs in the model is open.
        </Paragraph>
        <Specification />
        <ObjectModel />
        <Append
            identifier="model"
            type=".json"
        >
            ![[ model.json ]]
        </Append>
        <Append
            identifier="specification"
            type=".md"
        >
            ![[ specification.md ]]
        </Append>
    </Chapter>
);
