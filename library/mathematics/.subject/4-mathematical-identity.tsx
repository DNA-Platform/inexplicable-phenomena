import { Chapter, Means, Paragraph, Title } from '@dna-platform/public';
import { Synopsis } from '../../.reference/4-the-faces~code.tsx';
import { chapter as MathematicalIdentitySynopsis } from '../.identity/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ The Biography of Subjective Identity ]]( Mathematical Identity )</Title>
        <Synopsis>{MathematicalIdentitySynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ The Biography of Subjective Identity ]]( Mathematical Identity )</Means>
        </Paragraph>
    </Chapter>
);
