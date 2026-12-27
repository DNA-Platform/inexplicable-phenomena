import { Append, Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ Biographies ]]
            <Subtitle>A Book of One Person, on the Base</Subtitle>
        </Title>
        <Hierarchy root="planned/$Picture planned/$IdentityTheme identity/$Signature" />
        <Paragraph>
            <Means>$[[ The identity book ]]( Public Identity )</Means> is an <Means>$[[ Autobiography ]]( Public Reference Manual / On Autobiographies )</Means>, and it uses <Means>$[[ the Book ]]( ./Books )</Means> as it is. Its Illustrator shows Pictures: a photograph or a painting beside a chapter, and where a chapter has none, a piece of art chosen to go with it, which is part of the work. A Picture follows the words, moving to the nearest figure as the reader scrolls, which suits a book of pictures and not a book of code. The theme has the opalescent colours of the signature, which is in the chapter My Signature. Where the art comes from is open.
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
