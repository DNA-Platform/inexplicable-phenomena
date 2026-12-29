import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ The Spelling of a Field Says Who May Write It ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            The name of a field determines which code can write to it. A page can set $lit, which starts with a dollar sign, through the prop lit. The field warmth is private to the chemical and is also reactive. The field _presses, which starts with an underscore, is inert, and a write to it renders nothing. The @inert() and @reactive() decorators override this naming rule.
        </Paragraph>
        <Code
            identifier="lamp"
            type=".tsx"
        />
        <Paragraph>
            $Chemistry watches only the properties that exist on the instance, so a field must be declared with a value. A field declared only with ?: does not exist on the instance under the compiler settings of this library, and a write to it never renders.
        </Paragraph>
        <Paragraph>
            In the manual, the dollar sign <Means>$[[ marks who may write ]]( Public Reference Manual / marks who may write )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="lamp"
            type=".tsx"
        >
            ![[ lamp.tsx ]]
        </Append>
    </Chapter>
);
