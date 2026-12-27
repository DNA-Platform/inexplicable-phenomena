import { $, $Chemical } from '@dna-platform/chemistry';
import { Paragraph } from '@dna-platform/public';

export class $Greeting extends $Chemical {
    view() {
        return (
            <Paragraph>
                A Chemical that renders a Paragraph.
            </Paragraph>
        );
    }
}

export const Greeting = $($Greeting);
