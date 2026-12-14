import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Synopsis } from '../reference/1.6-on-synopses~code.tsx';
import { chapter as PublicReferenceManualSynopsis } from '../reference/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ The .Public Reference Manual ]]( Public Reference Manual )</Title>
        <Synopsis>{PublicReferenceManualSynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ The .Public Reference Manual ]]( Public Reference Manual )</Means>
        </Paragraph>
    </Chapter>
);
