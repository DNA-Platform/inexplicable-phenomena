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
            The dollar sign <Mention>[[[ marks who may write ]]]</Mention>. Code outside the Chemical can set a field named $lit, and a page sets it with the prop lit. A field named warmth is private to the Chemical and is reactive in the same way. A field whose name starts with an underscore is inert: writing to it does not render the view again.
        </Paragraph>
        <Paragraph>
            The dollar sign is reclaimed as the token of representation. $Lamp is the class, and <Mention>[[[ Lamp is the component that a page uses ]]]</Mention>.
        </Paragraph>
        <Paragraph>
            $Chemistry combines functional and object-oriented programming. The view is a pure function of the object, and the object contains the state. The design is object-oriented: behavior is attached to a class, so that a subclass can override it.
        </Paragraph>
        <Paragraph>
            The metaphor is chemistry. A Chemical bonds with the Chemicals written inside it. They <Mention>[[[ arrive in a constructor named for its class ]]]</Mention> as objects, and a change to one of them is a reaction that updates every view that read it.
        </Paragraph>
        <Code
            identifier="bond"
            type=".tsx"
        />
        <Paragraph>
            The same sign registers <Mention>[[[ a stand-in for a component within a class ]]]</Mention>. Within a <Means>$[[ Book ]]( ./On Books )</Means> the <Means>$[[ Theme ]]( ./On Themes )</Means> is the Theme of the library, and within a <Means>$[[ Design ]]( ./On Designs )</Means> it is the Design Theme.
        </Paragraph>
        <Code
            identifier="registration"
            type=".tsx"
        />
        <Paragraph>
            <Means>$[[ Writing ]]( ./On Public )</Means> extends Chemical, so every part of a library, from a Book to a Letter, is a Chemical.
        </Paragraph>
        <Paragraph>
            $Chemistry has its own book, <Means>$[[ Inexplicably $Reactive ]]( Chemistry )</Means>, which documents the conventions for using it and its gaps.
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
