import { Append, Chapter, Paragraph, Title } from '@dna-platform/public';
import { Listing } from '../../reference/12-the-reference-manual~code.tsx';
import { Signature } from './1-the-signature~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ The Signature ]]</Title>
        <Paragraph>
            The team, honestly defined, is an AI on Claude with different team members; I am its
            representative. A book of this library signed Doug is a book of the team, signed by its
            representative, and the signature refers here. The team may speak as me to comment on something,
            or write an act as mine; where it appears as itself, it appears under this definition.
        </Paragraph>
        <Paragraph>
            My name is drawn as a thing of its own, and it is kept beside this chapter so that it is known to
            stand for me: <Signature>Doug</Signature>. It turns turquoise as the pointer comes near, keeping
            its outline in black, and grows a little when the pointer is close. Under the pointer it waits two
            seconds and then begins to shimmer, slowly, until it is full at ten. It keeps the shimmer it has
            reached when the pointer leaves, and goes on from there when the pointer returns. The shimmer is
            the one the words coming soon wore before this library opened. A book signed Doug draws the name
            from here.
        </Paragraph>
        <Listing
            identifier="code"
            type=".tsx"
        />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
