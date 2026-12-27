import { Append, Code, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Languages</Part>
        <Title>
            [[ On $Chemistry ]]( On Chemistry )
            <Subtitle>The Language of Chemicals</Subtitle>
        </Title>
        <Code
            identifier="fields"
            type=".tsx"
        />
        <Paragraph>
            A Chemical is a class that renders itself. Its fields are its state, its methods act on that state, and its view is how it is rendered. A change to a field renders the view again. There is no setState, no hook and no list of dependencies.
        </Paragraph>
        <Paragraph>
            The dollar sign <Mention>[[[ marks who may write ]]]</Mention>. A field named $lit is one the outside may set, and a page sets it by writing lit. A field named warmth is the Chemical's own, and it is just as live. A field that begins with an underscore is inert: a write to it renders nothing again.
        </Paragraph>
        <Paragraph>
            The dollar sign is reclaimed as the token of representation. $Lamp is the class, and <Mention>[[[ Lamp is what a page writes ]]]</Mention>.
        </Paragraph>
        <Paragraph>
            $Chemistry joins the functional and the object-oriented. The view is a pure function of the object, and the object is where the state lives. We think in objects: a thing attaches to a class, so that a subclass can override it.
        </Paragraph>
        <Paragraph>
            The metaphor is chemistry. A Chemical bonds with the Chemicals written inside it. They <Mention>[[[ arrive in a constructor named for its class ]]]</Mention>, as the objects they are, and a change to one is a reaction that reaches whatever read it.
        </Paragraph>
        <Code
            identifier="bond"
            type=".tsx"
        />
        <Paragraph>
            The same sign marks <Mention>[[[ what stands for a thing in a place ]]]</Mention>. For a <Means>$[[ Book ]]( ./On Books )</Means> the <Means>$[[ Theme ]]( ./On Themes )</Means> is the library's, and for a <Means>$[[ Design ]]( ./On Designs )</Means> it is the Design Theme.
        </Paragraph>
        <Code
            identifier="registration"
            type=".tsx"
        />
        <Paragraph>
            Every <Means>$[[ Writing ]]( ./On Public )</Means> is a Chemical, so a library is $Chemistry from its Books down to its letters.
        </Paragraph>
        <Paragraph>
            $Chemistry has a book of its own, <Means>$[[ Inexplicably $Reactive ]]( Chemistry )</Means>, with the conventions it is used by and the gaps it leaves.
        </Paragraph>
        <Paragraph>
            The lamp and the chandelier are written for this manual, and the two registrations are the library's own. The counter is from The Reactivity Contract and the book from Structural Patterns, both in the Authorship book of $Chemistry's branch library, copied on 10 December 2026.
        </Paragraph>
        <Listing />
        <Append
            identifier="fields"
            type=".tsx"
        >
            ![[ fields.tsx ]]
        </Append>
        <Append
            identifier="bond"
            type=".tsx"
        >
            ![[ bond.tsx ]]
        </Append>
        <Append
            identifier="registration"
            type=".tsx"
        >
            ![[ registration.tsx ]]
        </Append>
        <Append
            identifier="counter"
            type=".tsx"
        >
            ![[ counter.tsx ]]
        </Append>
        <Append
            identifier="book"
            type=".tsx"
        >
            ![[ book.tsx ]]
        </Append>
    </Chapter>
);
