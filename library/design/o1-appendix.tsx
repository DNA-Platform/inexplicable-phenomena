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
            What this book needs and no other book does: the <Means>$[[ Tests ]]( ./Tests )</Means> of what its chapters promise, and its <Means>$[[ Templates ]]( ./Templates )</Means>. The Appendix comes after the Chapters and is never one of them.
        </Paragraph>
    </Chapter>
);
