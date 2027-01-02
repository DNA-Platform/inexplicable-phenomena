import { Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { PartCover } from '../reference/1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>Appendix</Part>
        <Title>
            [[ Appendix ]]
        </Title>
        <Paragraph>
            The Appendix contains what more than one chapter uses: the <Means>$[[ Files ]]( ./Files )</Means> that its illustrations are drawn from, the <Means>$[[ Tests ]]( ./Tests )</Means> that go through several of its chapters, and its <Means>$[[ Templates ]]( ./Templates )</Means>. The Appendix comes after the Chapters and is not one of them.
        </Paragraph>
    </Chapter>
);
