import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Synopsis } from '../reference/1.6-on-synopses~code.tsx';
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
