import { Append, Means, Paragraph, Title } from '@dna-platform/public';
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
            Naming is hard because a name is a commitment made in public. The moment a piece of writing is called a chapter it inherits a title, a place in a table of contents, a number, a part above it, the possibility of a synopsis, and the expectation that it can be turned to. None of that was decided; all of it was inherited. That is the whole argument for choosing words from one place. Take the words of a book, book and chapter and cover and table of contents, and the vocabulary arrives with its own completeness check. A book with a cover and a synopsis and a table but no index is missing something, and the word book says what. An index, a dedication, a footnote, an appendix: every one of these is already sitting on a shelf in the language, named and understood by anyone who has ever held a book, waiting to be noticed as absent. The right abstraction affords the discovery of its own missing pieces. The wrong one affords nothing, and leaves a pile of parts that each have a name and together have none, which is cutesy abstract art.
        </Paragraph>
        <Paragraph>
            In a library of code the inheritance is no figure of speech. A class hands its name down to every class beneath it, and a type to every writing that carries it, so one bad name propagates forever, faithfully, into corners nobody will think to look. The most general words deserve the most care for exactly that reason. What gets to be the Book is not a detail to be settled in an afternoon; it is the decision every catalogue above it and every chapter beneath it will have to live with.
        </Paragraph>
        <Paragraph>
            The test is whether the words come from somewhere that already fits together. This library is built out of writing, so its words are writing's words, and the check runs every time a new abstraction needs a name. What does a browser remember of a book between visits? The first name that comes to hand is the reader, and it is wrong, because a reader is a person and a person is not in a library; what is in the library is what the person leaves behind, and the language of books has had names for those for centuries. A bookmark, where the book was left open. A note in the margin. A journey, which the <Means>$[[ manual ]]( Public Reference Manual / On Journeys )</Means> already called it. Nothing on that list wants a holder; each of them wants to be kept, and kept turns out to be the one word the manual was already using for what survives a refresh. The name was there. It only had to be found rather than invented.
        </Paragraph>
        <Paragraph>
            Semantic consistency is the discipline of finding rather than inventing. It is slower at the start, because the found word carries obligations the invented one would have let me skip, and faster everywhere after, because every reader of the code already knows what a margin is for. It also keeps the code honest. A class named for what it is can be caught being something else; a class named for what it was hoped to be cannot.
        </Paragraph>
        <Paragraph>
            Naming is the essence of code design, because an abstraction is a set of names that have to fit together. Call something a Book and say it is made of Words, and every name in the code can be correct while the code is wrong: a book is made of chapters, chapters of sections and paragraphs, and a reader meets a word only at the bottom of all that. Divide a car into its painted and unpainted parts and the division is exhaustive, true, and useless to anyone who has to fix the car. The pieces of an abstraction are pieces of a puzzle, chosen as much for the pieces they have to meet as for the picture on their faces, and every framework worth learning names its parts with exactly that care. Its documentation reads like a vocabulary, and that is the compliment.
        </Paragraph>
        <Paragraph>
            A found word also has to be a word people use. Meaning is only meaning if someone knows the meaning of the words, and a vocabulary nobody shares is a private language with a public address. The language of books keeps a back room full of words that are perfectly exact and almost never spoken: the frontispiece, the colophon, the recto, the masthead, which most readers would sooner place on a boat. They sound like books and say very little to the people who read them. The shelf to take words from is the one everyone has stood in front of, where a cover, a chapter and an index need no introduction. An ornithopter is, strictly speaking, a flying machine, and nobody has ever taken one to the airport.
        </Paragraph>
        <Paragraph>
            The other temptation is nearer to hand, because it is the screen everything here is read on. The web arrived with nouns of its own, the page and the tab, the panel, the editor, the mode, and they are always the first words within reach. They name the medium and not what is read on it. A chapter here is viewed on what looks like a page, since the layout borrows the look of a book, and it remains a chapter; the library scrolls where a book would turn, which changes how it is seen and not what it is. The tree at the left is <Means>$[[ shown like the files of a code editor ]]( Public Reference Manual / On Content Catalogues )</Means>, because anyone who has written code can already read one, and the library still has no files and no folders. The look was borrowed. The name never is.
        </Paragraph>
        <Paragraph>
            So before any word is chosen, an abstraction has to be given its place in the metaphor. A piece of writing at some rank, a paragraph or a chapter or a book, is a noun. An annotation on a writing, a state it is in or a role it plays, reads in a sentence about that writing: an adjective for a state, closed or paginated, a noun for a role, an author or a cover. A <Means>$[[ highlight ]]( Public Reference Manual / On Interactions )</Means> is a type of annotation, and a highlighted sentence is a sentence that carries one; the noun and the participle are not interchangeable, and choosing between them is half of naming. A subclass is a sentence too, and it has to be true. <Means>$[[ A manual's cover ]]( Public Reference Manual / On Covers )</Means> is a cover. A bar across the top that depends on a cover is not one, any more than a translator built on an assistant is a kind of assistant.
        </Paragraph>
        <Paragraph>
            Compound names have a grammar of their own, and English settled it long ago: the type comes last. Light blue is a color, while blue light is closer to a laser. A Shetland pony is a pony, small in one particular and rather charming way, so it keeps the noun and takes a word in front of it; a wolf and a dog were given separate nouns because people had long since treated them as different animals. Every abstraction faces the same choice, a modifier on a word it shares or a noun of its own, and the answer is already in how people speak. Where every instance is alike, all of them share one name, which is why a chapter is a Chapter in every book that has one.
        </Paragraph>
        <Paragraph>
            A name also has to leave room for what comes later. The figures this library sets in characters were very nearly called drawings, and a drawing is made by a hand holding a pencil. The day the library needs a real drawing, the word would already be spent, and the puzzle would hold two pieces cut to the same shape. What those figures share is not how they were made but what they show, an abstraction, so that is their name; the characters on a dark ground are a theme, the honest word for a way of looking at a certain kind of data. Scalable code begins there, with ideas that fit.
        </Paragraph>
        <Paragraph>
            The name comes first, and the code follows it. A word that fits says what the abstraction holds, what it can be asked and what it is still missing, so a member the word does not imply is a question about the member or about the word. A lexicon can be tested before it is trusted, the way the old entrance exams tested vocabulary, one analogy at a time: a highlight is to a highlighted sentence as a note is to a noted paragraph. When the analogies hold, the words fit together, and the code has a fair chance of being useful for a long time.
        </Paragraph>
        <Paragraph>
            Cache invalidation is still hard. That one is on you.
        </Paragraph>
        <Append
            identifier="said"
            type=".md"
        >
            ![[ said.md ]]
        </Append>
    </Chapter>
);
