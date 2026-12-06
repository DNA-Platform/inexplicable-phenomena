import { Chapter, Means, Paragraph, Title } from '@dna-platform/public';
import { Synopsis } from '../.reference/4-the-faces~code.tsx';
import { chapter as NeuroscienceSynopsis } from '../neuroscience/.subject/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Neuroscience ]]</Title>
        <Synopsis>{NeuroscienceSynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ Neuroscience ]]</Means>
        </Paragraph>
    </Chapter>
);
