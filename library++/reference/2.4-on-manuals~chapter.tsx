import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from './1-on-chapters~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Books</Part>
        <Title>[[ On Ledgers ]]</Title>
        <Specification />
        <Paragraph>
            A Ledger is a <Means>$[[ Book ]]( ./On Books )</Means> of what was spent, an entry to a line.
        </Paragraph>
        <Code
            identifier="entry"
            type=".tsx"
        />
        <Listing />
        <Append
            identifier="specification"
            type=".md"
        >
            ![[ specification.md ]]
        </Append>
        <Append
            identifier="entry"
            type=".tsx"
        >
            ![[ entry.tsx ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
