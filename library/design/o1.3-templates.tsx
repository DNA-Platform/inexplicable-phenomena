import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Viewer } from '../reference/2.3-on-designs~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Appendix</Part>
        <Title>
            [[ Templates ]]
            <Subtitle>A Template for a New Design</Subtitle>
        </Title>
        <Paragraph>
            A design for a part of the library that does not exist yet starts from this page. The page already has the Navigator, the Page and the Illustrator of the library, and every title, heading, figure and paragraph in it has a margin with interactives, so a note can be added anywhere. Clicking the page opens it, and its three short chapters describe it.
        </Paragraph>
        <Paragraph>
            A new design is a copy of this file, placed beside the chapter that it designs, with its own name, chapters and figures. The interactives of <Means>$[[ Books ]]( ./Books )</Means> were designed from this template. <Means>$[[ Designs ]]( ./Designs )</Means> describes a design that starts from a captured page instead.
        </Paragraph>
        <Viewer />
        <Append
            identifier="template"
            type=".html"
        >
            ![[ template.html ]]
        </Append>
    </Chapter>
);
