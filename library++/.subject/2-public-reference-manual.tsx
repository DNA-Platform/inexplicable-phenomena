import { Chapter, Means, Paragraph, Title } from '@dna-platform/public';
import { Synopsis } from '../reference/9-the-faces~code.tsx';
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
