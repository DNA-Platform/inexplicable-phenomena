import { ReactNode } from 'react';
import { $, $Chemical } from '@dna-platform/chemistry';
import { $Code, $Paragraph } from '@dna-platform/public';

// AN INSET IS A CODE BLOCK SET INTO THE PROSE, Doug's word of 5 December 2026, "examples as code block insets",
// where a listing lists a file of the book's own. It takes the listing's night rather than a second palette, on
// the same word: "code blocks should look like code resources, that beautiful dark with highlighting against the
// book white of the view." A face and not a noun, by How a Thing Is Named: it writes nothing a Code does not
// already write, so it is a Code with a look, and the theme carries the look in its own part.
export class $Inset extends $Code {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-inset');
    }
}

// AN EXAMPLE IS A SOURCE AND WHAT IT PRINTS, numbered, which is the form a markdown specification uses and says
// why: the CommonMark spec's own 1.3, "It contains many examples with side-by-side Markdown and HTML. These are
// intended to double as conformance tests." Ours pairs the chapter a writer writes with the definition it prints,
// which is the same claim one level up, and it is the one thing on the page a hand-authored specimen cannot fake.
// The number is the theme's counter, since nothing in the writing knows where it stands among its siblings.
export class $Example extends $Paragraph {
    $source = '';
    $prints = '';

    $Example(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const Inset = $(inset);
        return (
            <>
                <Inset
                    identifier={this.$source}
                    type=".txt"
                    language="typescript"
                />
                <Inset
                    identifier={this.$prints}
                    type=".md"
                    language="markdown"
                />
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-example');
    }
}

export const Inset = $($Inset);
export const Example = $($Example);

const inset = Inset;
