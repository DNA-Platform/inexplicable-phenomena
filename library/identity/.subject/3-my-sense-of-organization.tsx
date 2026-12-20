import { Append, Heading, Image, Means, Paragraph, Section, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ My Sense of Organization ]]
            <Subtitle>Necessary, and Nowhere Near Sufficient</Subtitle>
        </Title>
        <Paragraph>
            I have a deep sense of what I find beautiful, and organization is not the whole of it. It is the part that has to come first. A formula must be well formed before anyone can ask whether it is true, and a page must be organized before anyone can tell whether it is even subject to being beautiful. Without that, a reader isn't looking at something ugly. They're looking at something for which the question is undefined, the way a relationship is undefined between two things that have nothing to do with each other, like love and tires. This chapter is about the necessary part, and about the places where the rest shows through anyway. The words I actually used along the way are kept beside it.
        </Paragraph>
        <Section>
            <Heading>Order You Can See</Heading>
            <Paragraph>
                Design begins before anything is drawn, with what things are and how they relate. Get that right and a page has something to say. Get it wrong and no amount of drawing will rescue it.
            </Paragraph>
            <Paragraph>
                So the words come first. A library is made of books, chapters, parts, subjects and catalogues, and those are the words we use. Asking what a book is turns out to be the same question as asking what the word "book" means, and a borrowed metaphor answers neither, because every new reader has to be let in on it. The words of the domain explain themselves. When something really doesn't have a name yet, stop and find one. In code, the right name is usually the one the code is already using.
            </Paragraph>
            <Paragraph>
                Names are part of the organization, not labels you stick on at the end. Every part and chapter of a <Means>$[[ Reference Manual ]]( Public Reference Manual / On Manuals )</Means> is titled On and a plural: On Books, On Covers, On Manuals. It looks like a small thing until one title breaks the pattern and the reader starts wondering what else was left to chance. The shortest clear name wins, and the whole vocabulary should sound like one person chose it.
            </Paragraph>
            <Paragraph>
                Most of what the library holds is an object in a hierarchy of types, so the books are organized the way the objects are. A <Means>$[[ part ]]( Public Reference Manual / On Parts )</Means> is a type, and its chapters are the types of it. An <Means>$[[ Autobiography ]]( Public Reference Manual / On Autobiographies )</Means> is a kind of <Means>$[[ Biography ]]( Public Reference Manual / On Biographies )</Means>, so it stands right next to one. That's why <Means>$[[ On Books ]]( Public Reference Manual / On Books )</Means> is one of my favorite parts. It gets you thinking in types without ever giving a lecture about it.
            </Paragraph>
            <Paragraph>
                If a book has parts, everything goes in one, except the <Means>$[[ Cover ]]( Public Reference Manual / On Covers )</Means>, the <Means>$[[ Synopsis ]]( Public Reference Manual / On Synopses )</Means> and the <Means>$[[ Table of Contents ]]( Public Reference Manual / On Contents )</Means>, which belong to the whole book. A part reads a lot like a chapter, with a short catalogue of what's in it. Parts can nest as a book grows. Chapters never do. And the nesting stays shallow, because a book that needs a map to find its map has lost the plot. Parts are ordered by hand, chapters alphabetically. Learn one part and you've learned them all.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Closed Under Books</Heading>
            <Paragraph>
                This library is closed under books, which is a mathematician's way of saying that everything there is to know about it is in one of its books, including the code that draws it. In Semantic Reference Theory, where this library began, a catalogue is a way of organizing references into subjects, and here that is exactly what a <Means>$[[ Subject ]]( Public Reference Manual / On Subjects )</Means> does: it is a book that catalogues other books, other subjects included. So the tree of subjects is the library's catalogue, and the library is the subject at the top, cataloguing itself with a perfectly straight face.
            </Paragraph>
            <Paragraph>
                The Reference Manual is what keeps that promise honest. It holds the code the whole library uses, each piece in the chapter for the type it belongs to, and every subject gets a manual of its own. Because the code lives in the book, the book is a specification of the library, and the organization has to know where the next piece goes before anyone writes it.
            </Paragraph>
            <Paragraph>
                It reads the way you read code. The contents sit on the left as a <Means>$[[ file tree ]]( Public Reference Manual / On Content Catalogues )</Means>, the words in the middle, and the open chapter's files on the right. The tree is taken almost exactly from a code editor, arrows for folders and squares for files, because anyone who has written code already knows how to read it, and an affordance a reader already knows is one they never have to learn. Only the part you're reading stays open, so the tree tells you where you are and politely keeps quiet about everything else.
            </Paragraph>
            <Paragraph>
                Every chapter opens the same way: something code-like on the right, then a title, a subtitle and a block of code. It's less a rule than a question the form keeps asking. What do we actually have to show here?
            </Paragraph>
        </Section>
        <Section>
            <Heading>White, and Then Dark</Heading>
            <Paragraph>
                Underneath every book, the library is clean, crisp, minimal and careful with space. One typeface. Nothing bold, ever, so depth has to come from size, tone and indent, which turns out to be all it ever needed. White paper with no shading, and nothing takes up room it doesn't use.
            </Paragraph>
            <Paragraph>
                The ink is a pencil grey with the faintest hint of Tiffany blue, just enough that you might look twice and wonder whether the text is blue.
            </Paragraph>
            <Paragraph>
                And then there's the <Means>$[[ code ]]( Public Reference Manual / On Listings )</Means>, dark and full of color and set right into the white of the page. The page is quiet enough that one contrast can carry the whole of it, and restraint everywhere else is what lets the one bold thing land. Here's On Chapters.
            </Paragraph>
            <Image
                identifier="chapters"
                type=".png"
            />
            <Paragraph>
                Nothing on that page is decoration. The tree tells you where you are. The dark block shows you the shape of a chapter before you've read a word of it. The file next to it is the real code, not a picture of code. Every square and arrow is there to be pressed. And I love those code colors exactly as they are.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Dedications</Heading>
            <Paragraph>
                Every color here has a name, and every name has a story. The grey is a pencil's, a 9B pressed down hard. The black is Hofstadter's, taken from the cover of the twentieth anniversary edition of Gödel, Escher, Bach, which I was fairly sure, looking at it, was not quite black. It isn't. It seems only fair that a library which catalogues itself should borrow its black from a book about strange loops. The blue is Tiffany's, and the colors in <Means>$[[ my name ]]( ./My Signature )</Means> are the opalescent ones from an old teaser. Each one sits in the <Means>$[[ Theme ]]( Public Reference Manual / On Themes )</Means> with a line saying where it came from. Each is a dedication, and together they make the palette feel lived in. A color borrowed from something real keeps much better company than one picked by eye.
            </Paragraph>
        </Section>
        <Section>
            <Heading>A Look for Each Book</Heading>
            <Paragraph>
                Every book deserves an aesthetic of its own, one that complements what it's for. A book has a purpose in the library, and the way it presents knowledge, in all its forms, should reflect that purpose.
            </Paragraph>
            <Paragraph>
                But a new look starts from the one that already works. The first version is the book exactly as it is, and each version after it changes one thing. Every version is a sketch, and sketching is how belief changes before anything is formal, so each one is judged the way a reader will meet it, open in a browser, on a phone and on a desktop, beside the manual. Only then is one chosen and the book updated from it. A look, like an axiom, is chosen rather than derived.
            </Paragraph>
            <Paragraph>
                Inspiration can lend a book a few things without lending it a theme. <Means>$[[ A book of designs ]]( Public Designs )</Means> might borrow from Mondrian, a color or two, or the way his lines divide a plane, and still be a book of this library, speaking the same language as the manual. Being inspired by something and being themed on it aren't even close to the same thing. That shared language isn't a constraint on design. It's the reason to have a language at all, and it's why the design book's code lives where all the code lives, in the manual's chapter <Means>$[[ On Designs ]]( Public Reference Manual / On Designs )</Means>.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Squares and Arrows</Heading>
            <Paragraph>
                Mostly, you find your way through these books with small, unlabeled squares and arrows. A row of worded buttons is a vocabulary quiz nobody signed up for. A square or an arrow just asks to be tried, and trying it is half the fun of moving through a book. Don Norman gave this its names in The Design of Everyday Things: an affordance is what a thing lets you do, and a signifier is what tells you so. A control without a signifier is decoration with ambitions. How much you get to discover is a decision, made one control at a time, and the most obvious thing to do should never take more than one press. Want to open a design? Press the design.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Past the Threshold</Heading>
            <Paragraph>
                Past the threshold that organization sets, beauty is harder to name, which is much of why it's worth the chase. Whatever is true constrains how it can be said, but rarely to a single way of saying it, and the slack that truth leaves is where style lives. In a formal system beauty is the moment a small expression turns out to imply a great deal, as when equality, the relation every logic takes for granted, turns out to be one of the least fundamental relationships there is. In a notation it's a touch of whimsy, an unwavering commitment to arrows, and symbols you can type on an ordinary keyboard, since nobody has ever texted a friend in LaTeX. None of those choices is arbitrary, and none of them is only about beauty. An aesthetic that served nothing but beauty would be a narrow sort of aesthetic.
            </Paragraph>
            <Paragraph>
                Finding the right representation for a problem is painting. On a page it's a contrast that carries everything, a color that means something to the person who chose it, a name that shimmers only for the reader who lingers. And in prose it's a <Means>$[[ voice ]]( ./My Voice )</Means> with something to say. None of that can be organized into existence.
            </Paragraph>
        </Section>
        <Append
            identifier="chapters"
            type=".png"
        >
            ![[ chapters.png ]]
        </Append>
        <Append
            identifier="said"
            type=".md"
        >
            ![[ said.md ]]
        </Append>
    </Chapter>
);
