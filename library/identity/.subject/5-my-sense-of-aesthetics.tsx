import { Append, Image, Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ My Sense of Aesthetics ]]
            <Subtitle>A Book Crossed with a Code Editor</Subtitle>
        </Title>
        <Paragraph>
            There is a book in the center of this page. It is very subtle, but it is real: a column of paper, a running head, a title set the way a printer would set it, and everything that helps you read kept to the edges, where it belongs.
        </Paragraph>
        <Paragraph>
            On the right is the <Means>$[[ Illustrator ]]( Public Reference Manual / On Listings )</Means>, and it solves a problem everyone has felt. The pane on the right of a chat, or a code editor split in two, holds what you most need to see, and neither treats it as a first-class part of the layout. Here it is one of three regions, the Navigator, the Page and the Illustrator, and the layout is built around it instead of bolted onto it.
        </Paragraph>
        <Paragraph>
            Dark and light are not decoration. Light is the page, the symbolic and the auditory, the place you read and hear yourself read; dark is the illustration, the visual and the spatial, the place you look. Side by side they make stripes, and a stripe of dark against light is what looks most beautiful to me. It also frames what Inexplicable Phenomena expects a book to be: something like two thirds visual, though the visuals can be interactive, with words of their own.
        </Paragraph>
        <Paragraph>
            The controls are designed like doorknobs. A doorknob affords its use, and nobody reads a manual for one; a control should be only as salient as it is important. The <Means>$[[ theme's switch ]]( Public Reference Manual / On Switches )</Means> is obvious, because a reader should find it at once. The <Means>$[[ squares ]]( Public Reference Manual / On Interactives )</Means>, another way through the book, are easy to miss and invaluable once learned. The <Means>$[[ arrows ]]( Public Reference Manual / On Running Heads )</Means> are practically hidden, and once you know them they make life easier.
        </Paragraph>
        <Paragraph>
            Illustrations should be individuated. Several illustrations in one place read as one blur until each has an edge of its own, a slightly lighter border, so the eye knows where one idea ends and the next begins.
        </Paragraph>
        <Paragraph>
            Some ideas are better set in characters than in pictures. An abstraction is an illustration made of text, light characters on a dark ground with nothing rendered and nothing filled, and it is adjusted the way text is adjusted, by color and weight and nothing else. It is honest about what it is: the boxes are made of the same stuff as the words.
        </Paragraph>
        <Paragraph>
            A book is designed on two sides at once, the interface a reader sees and the code that makes it, and I want both on the same page. The web design runs down its devices, and beside it the code is set out as abstractions. Press an illustration and the page goes to the place that discusses it, so the illustrations are a table of contents of their own; press a box and what it names opens wherever the library documents it best.
        </Paragraph>
        <Paragraph>
            The Illustrator is the immersive place for an illustration. A figure on the page is the same illustration held in the line of reading, with a caption and whatever controls it needs, and a good page often has both. That is a pattern worth reusing everywhere.
        </Paragraph>
        <Paragraph>
            Here is the screen that made me write this.
        </Paragraph>
        <Image
            identifier="the-book"
            type=".png"
        />
        <Paragraph>
            It is, I think, a genuinely professional answer to a real layout problem, and it came from crossing the aesthetics of a book with the aesthetics of a code editor.
        </Paragraph>
        <Image
            identifier="metamer"
            type=".png"
        />
        <Paragraph>
            Two colours can be one colour. The square that opens a note is outlined in a single pixel of Tiffany blue, and a line that fine keeps nearly all of its lightness and gives up most of its colour on the way to the eye. Fill the note with Tiffany and the box shouts over the little square that opened it; fill it with <Means>$[[ Doug's Annotation Light Blue ]]( Public Reference Manual / On Themes )</Means>, paler and quieter on paper, and the box and its hairline are seen as one blue. Side by side on a card they are plainly two colours, and in their places the difference disappears: a metamer of the eye's making rather than the retina's. On the night of an illustration the problem runs the other way, so a note there keeps its darker blue.
        </Paragraph>
        <Append
            identifier="the-book"
            type=".png"
        >
            ![[ the-book.png ]]
        </Append>
        <Append
            identifier="metamer"
            type=".png"
        >
            ![[ metamer.png ]]
        </Append>
    </Chapter>
);
