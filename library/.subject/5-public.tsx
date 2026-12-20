import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Synopsis } from '../reference/1.6-on-synopses~code.tsx';
import { chapter as PublicSynopsis } from '../.public/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Inexplicable .Publication ]]( Public )</Title>
        <Synopsis>{PublicSynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ Inexplicable .Publication ]]( Public )</Means>
        </Paragraph>
    </Chapter>
);
