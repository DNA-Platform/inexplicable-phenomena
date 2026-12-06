import { Chapter, Means, Paragraph, Title } from '@dna-platform/public';
import { Synopsis } from '../../.reference/4-the-faces~code.tsx';
import { chapter as MathematicalDesignSynopsis } from '../.design/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Subjective Design ]]( Mathematical Design )</Title>
        <Synopsis>{MathematicalDesignSynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ Subjective Design ]]( Mathematical Design )</Means>
        </Paragraph>
    </Chapter>
);
