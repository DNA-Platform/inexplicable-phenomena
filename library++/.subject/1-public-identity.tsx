import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Synopsis } from '../reference/1.6-on-synopses~code.tsx';
import { chapter as PublicIdentitySynopsis } from '../identity/.subject/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ .Doug ]]( Public Identity )</Title>
        <Synopsis>{PublicIdentitySynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ .Doug ]]( Public Identity )</Means>
        </Paragraph>
    </Chapter>
);
