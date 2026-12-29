import { Append, Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ Biographies ]]
            <Subtitle>A Book About One Person</Subtitle>
        </Title>
        <Hierarchy root="planned/$Picture planned/$IdentityTheme identity/$Signature" />
        <Paragraph>
            <Means>$[[ The identity book ]]( Public Identity )</Means> is an <Means>$[[ Autobiography ]]( Public Reference Manual / On Autobiographies )</Means>, and it uses <Means>$[[ the Book ]]( ./Books )</Means> without a subclass. Its Illustrator shows Pictures. A Picture is a photograph or a painting that accompanies a chapter. A chapter without one gets a piece of art selected for it, and selecting the art is part of the work. The Illustrator scrolls to the Picture of the nearest figure as the Page scrolls. That behavior suits a book of pictures and does not suit a book of code. The theme uses the opalescent colors of the signature in the chapter My Signature. The source of the art is not decided.
        </Paragraph>
        <ObjectModel />
        <Append
            identifier="model"
            type=".json"
        >
            ![[ model.json ]]
        </Append>
    </Chapter>
);
