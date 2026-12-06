import { Chapter, Means, Paragraph, Title } from '@dna-platform/public';
import { Synopsis } from '../reference/9-the-faces~code.tsx';
import { chapter as PublicProjectSynopsis } from '../project/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ The .Public Project ]]( Public Project )</Title>
        <Synopsis>{PublicProjectSynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ The .Public Project ]]( Public Project )</Means>
        </Paragraph>
    </Chapter>
);
