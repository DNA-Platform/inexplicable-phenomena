import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ A Stand-In Is Registered Once, Before Anything Draws ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            One line at the top of a module says what stands in for a part in a place: $(Book, PublicTheme)(Theme) reads, for a Book, a Public Theme is the library's Theme. The base Book asks for its theme as it defines itself, so every Book gets the library's.
        </Paragraph>
        <Code
            identifier="candle"
            type=".tsx"
        />
        <Paragraph>
            A registration is configuration, refused while anything draws. A subclass inherits what was registered for its base unless it registers its own, as a Design registers the Design Theme.
        </Paragraph>
        <Paragraph>
            The manual calls it <Means>$[[ what stands for a thing in a place ]]( Public Reference Manual / what stands for a thing in a place )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="candle"
            type=".tsx"
        >
            ![[ candle.tsx ]]
        </Append>
    </Chapter>
);
