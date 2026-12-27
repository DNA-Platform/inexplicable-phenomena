import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Synopsis } from '../reference/1.6-on-synopses~code.tsx';
import { chapter as PublicDesignSynopsis } from '../design/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ .Public Design ]]( Public Design )</Title>
        <Synopsis>{PublicDesignSynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ .Public Design ]]( Public Design )</Means>
        </Paragraph>
    </Chapter>
);
