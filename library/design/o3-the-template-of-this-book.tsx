import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Viewer } from '../reference/2.3-on-designs~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Appendix</Part>
        <Title>
            [[ The Template of This Book ]]
            <Subtitle>A Design to Copy</Subtitle>
        </Title>
        <Paragraph>
            A design of something that isn't in the library yet begins from this page. It has the library's Navigator, Page and Illustrator already, and every title, heading, figure and paragraph written in it gets a margin with the interactives in it, so a note can be left anywhere from the first minute. Press it to open it; it explains itself in three short chapters.
        </Paragraph>
        <Paragraph>
            Copy the file beside the chapter it designs, give it a name in its identity, and change only its chapters and its figures. The interactives of <Means>$[[ Books ]]( ./Books )</Means> are designed this way, and <Means>$[[ Designs ]]( ./Designs )</Means> says when to begin from a captured page instead.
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
