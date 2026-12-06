import { Chapter, Means, Paragraph, Title } from '@dna-platform/public';
import { Synopsis } from '../.reference/4-the-faces~code.tsx';
import { chapter as TheDesignSynopsis } from '../.design/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ The Design ]]</Title>
        <Synopsis>{TheDesignSynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ The Design ]]</Means>
        </Paragraph>
    </Chapter>
);
