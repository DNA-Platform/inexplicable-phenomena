import { Chapter, Means, Paragraph, Title } from '@dna-platform/public';
import { Synopsis } from '../reference/9-the-faces~code.tsx';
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
