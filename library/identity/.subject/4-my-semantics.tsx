import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ My Semantics ]]
            <Subtitle>The Other Hard Thing</Subtitle>
        </Title>
        <Paragraph>
            There are only two hard things in computer science, cache invalidation and naming things. Phil Karlton is credited with the line, and it has been repeated so often since that the repetition is part of the joke; somebody later appended off-by-one errors to the list of two, which is the kind of improvement a sentence can only earn by being right already, and Martin Fowler keeps a page of the variations. It lasts because it is a complaint dressed as a count. Everything else in the field is supposedly easy, and the two things left are the two things no compiler can check: whether a copy still agrees with its source, and whether a word still agrees with its thing.
        </Paragraph>
        <Paragraph>
            Those are the same hard thing. A cache is a name for a value that has moved on, and a name is a cache of a meaning. Both go stale in silence, both are consulted with full confidence after they do, and both are invalidated the same way, by somebody finally going back to the source. The humor is the deadpan of a man who had just watched both happen in one afternoon.
        </Paragraph>
        <Paragraph>
            Naming is hard because a name is a commitment made in public. The moment a thing is called a chapter it inherits a title, a place in a table of contents, a number, a part above it, the possibility of a synopsis, and the expectation that it can be turned to. None of that was decided; all of it was inherited. That is the whole argument for choosing words from one place. Take the words of a book, book and chapter and cover and table of contents, and the vocabulary arrives with its own completeness check. A book with a cover and a synopsis and a table but no index is missing something, and the word book says what. A dedication, a colophon, an errata slip, a frontispiece, a running head: every one of these is already sitting on a shelf in the language, named and understood, waiting to be noticed as absent. The right abstraction affords the discovery of its own missing pieces. The wrong one affords nothing, and leaves a pile of parts that each have a name and together have none, which is cutesy abstract art.
        </Paragraph>
        <Paragraph>
            The test is whether the words come from somewhere that already fits together. This library is built out of writing, so its words are writing's words, and the check runs every time a new thing needs a name. What does a browser remember of a book between visits? The first name that comes to hand is the reader, and it is wrong, because a reader is a person and a person is not in a library; what is in the library is what the person leaves behind, and the language of books has had names for those for centuries. A bookmark, where the book was left open. A note in the margin. A journey, which the <Means>$[[ manual ]]( Public Reference Manual / On Journeys )</Means> already called it. Nothing on that list wants a holder; each of them wants to be kept, and kept turns out to be the one word the manual was already using for the thing that survives a refresh. The name was there. It only had to be found rather than invented.
        </Paragraph>
        <Paragraph>
            Semantic consistency is the discipline of finding rather than inventing. It is slower at the start, because the found word carries obligations the invented one would have let me skip, and faster everywhere after, because every reader of the code already knows what a margin is for. It also keeps the code honest. A thing named for what it is can be caught being something else; a thing named for what it was hoped to be cannot.
        </Paragraph>
        <Paragraph>
            Naming is the essence of code design, because an abstraction is a set of names that have to fit together. Call something a Book and say it is made of Words, and every name in the code can be correct while the code is wrong: a book is made of chapters, chapters of sections and paragraphs, and a reader meets a word only at the bottom of all that. Divide a car into its painted and unpainted parts and the division is exhaustive, true, and useless to anyone who has to fix the car. The pieces of an abstraction are pieces of a puzzle, chosen as much for the pieces they have to meet as for the picture on their faces, and every framework worth learning names its parts with exactly that care. Its documentation reads like a vocabulary, and that is the compliment.
        </Paragraph>
        <Paragraph>
            A name also has to leave room for what comes later. The figures this library draws in characters were very nearly called drawings, and a drawing is made by a hand holding a pencil. The day the library needs a real drawing, the word would already be spent, and the puzzle would hold two pieces cut to the same shape. What those figures share is not how they were made but what they show, an abstraction, so that is their name; the characters on a dark ground are a theme, the honest word for a way of looking at a certain kind of data. Scalable code begins there, with ideas that fit.
        </Paragraph>
        <Paragraph>
            Cache invalidation is still hard. That one is on you.
        </Paragraph>
    </Chapter>
);
