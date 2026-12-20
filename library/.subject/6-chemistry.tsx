import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Synopsis } from '../reference/1.6-on-synopses~code.tsx';
import { chapter as ChemistrySynopsis } from '../chemistry/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Inexplicably $Reactive ]]( Chemistry )</Title>
        <Synopsis>{ChemistrySynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ Inexplicably $Reactive ]]( Chemistry )</Means>
        </Paragraph>
    </Chapter>
);
