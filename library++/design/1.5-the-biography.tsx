import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Class Hierarchy</Part>
        <Title>
            [[ The Biography ]]
            <Subtitle>A Book of One Person, on the Base</Subtitle>
        </Title>
        <Hierarchy root="planned/$Picture planned/$IdentityTheme identity/$Signature" />
        <Paragraph>
            <Means>$[[ The identity book ]]( Public Identity )</Means> is an <Means>$[[ Autobiography ]]( Public Reference Manual / On Autobiographies )</Means>, and it uses <Means>$[[ The Book ]]( ./The Book )</Means> as it is. Its Illustrator shows Pictures: a photograph or a painting kept beside a chapter, and where a chapter keeps none, a piece of art chosen to go with it, which is part of the work. A Picture follows the words, moving to the nearest figure as the reader scrolls, which is what a book of pictures wants and a book of code does not. The theme takes the opalescent colours of the signature, which stays in the chapter that signs itself. Picture or Plate, and where the art comes from, are open.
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
