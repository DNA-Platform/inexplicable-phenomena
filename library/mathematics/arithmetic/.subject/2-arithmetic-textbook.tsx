import { Chapter, Means, Paragraph, Title } from '@dna-platform/public';
import { Synopsis } from '../../../.reference/4-the-faces~code.tsx';
import { chapter as ArithmeticTextbookSynopsis } from '../.textbook/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ The Textbook of Arithmetic ]]( Arithmetic Textbook )</Title>
        <Synopsis>{ArithmeticTextbookSynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ The Textbook of Arithmetic ]]( Arithmetic Textbook )</Means>
        </Paragraph>
    </Chapter>
);
