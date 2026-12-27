import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Viewer } from '../reference/2.3-on-designs~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Appendix</Part>
        <Title>
            [[ Templates ]]
            <Subtitle>A Design to Copy</Subtitle>
        </Title>
        <Paragraph>
            A design of something that is not in the library yet begins from this page. It has the library's Navigator, Page and Illustrator already, and every title, heading, figure and paragraph written in it has a margin with the interactives in it, so a note can be left anywhere. A press opens it, and its three short chapters describe it.
        </Paragraph>
        <Paragraph>
            A new design is a copy of the file, beside the chapter it designs, with a name in its identity and its own chapters and figures. The interactives of <Means>$[[ Books ]]( ./Books )</Means> are designed this way. A design that begins from a captured page instead is described in <Means>$[[ Designs ]]( ./Designs )</Means>.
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
