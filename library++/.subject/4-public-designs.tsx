import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Synopsis } from '../reference/1.6-on-synopses~code.tsx';
import { chapter as PublicDesignsSynopsis } from '../design/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ The .Public Designs ]]( Public Designs )</Title>
        <Synopsis>{PublicDesignsSynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ The .Public Designs ]]( Public Designs )</Means>
        </Paragraph>
    </Chapter>
);
