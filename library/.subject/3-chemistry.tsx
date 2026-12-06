import { Chapter, Means, Paragraph, Title } from '@dna-platform/public';
import { Synopsis } from '../.reference/4-the-faces~code.tsx';
import { chapter as ChemistrySynopsis } from '../chemistry/.subject/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Chemistry ]]</Title>
        <Synopsis>{ChemistrySynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ Chemistry ]]</Means>
        </Paragraph>
    </Chapter>
);
