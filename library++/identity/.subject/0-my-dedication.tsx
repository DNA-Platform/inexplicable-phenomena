import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ My Dedication ]]
            <Subtitle>To Douglas Hofstadter</Subtitle>
        </Title>
        <Paragraph>
            This library is dedicated to Douglas Hofstadter.
        </Paragraph>
        <Paragraph>
            Every self-referential fixed point in it is an homage to Gödel, Escher, Bach, to I Am a Strange Loop, to Metamagical Themas and to the rest of his wonderful publications, and there are more of them than a careful editor would allow: <Means>$[[ a chapter of the design book that contains its own design ]]( Public Designs / Books )</Means>, <Means>$[[ a black in the theme ]]( ./My Sense of Organization )</Means> read off the cover of Gödel, Escher, Bach, and this chapter, which belongs to the library it dedicates and so dedicates itself along with everything else.
        </Paragraph>
        <Paragraph>
            Gödel, Escher, Bach is one of the only books I know that has never been digitized. Fitting, then, that the books of a library dedicated to him should be reflected in the mirror of metaphorical media. They are not books that have been digitized. They are digital natives, born on a screen with no analogue equivalent, and none of them should ever have an analogue copy.
        </Paragraph>
    </Chapter>
);
