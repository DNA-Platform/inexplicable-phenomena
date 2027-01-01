import { ElementType, ReactNode } from 'react';
import { $, selection } from '@dna-platform/chemistry';
import { $Annotation, $Append, $Book, $Cover, $Format, $TableOfContents, $Writing, ContainerProps, Given } from '@dna-platform/public';
import { appendixOf } from './2.4.1-on-appendices~code.tsx';
import { $Option, $Switch, OfABookSpecification } from './2.4.6-on-switches~code.tsx';

export class $Mode extends $Annotation {
    specification = new OfABookSpecification();

    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Mode)
                writing.annotations.express(annotation, false);
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class $EditorMode extends $Mode {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-editor-mode');
    }
}

export class $WordsAway extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-words-away');
    }
}

export class $WordsAwaySwitch extends $Switch {
    override $annotation: Given<$Annotation> | undefined = WordsAway;

    override container(props: ContainerProps): ReactNode {
        return super.container({ 'aria-label': this.on ? 'bring the words back' : 'slide the illustrator over the words', ...props });
    }

    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-words-away-switch');
    }
}

export class $Editor extends $Format {
    specification = new OfABookSpecification();
    stylesheet = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap';
    $openFile: $Append | undefined = undefined;
    override style: ElementType = selection.div.withConfig({ componentId: 'editor-style' })`
        body:has(& > .pd-book.pa-editing) { margin: 0; }
        &:has(> .pd-book.pa-editing) { display: grid; grid-template-columns: 17rem minmax(0, 44rem) minmax(34rem, 1fr); align-items: start; min-height: 100vh; transition: grid-template-columns .25s ease; }
        &:has(> .pd-book.pa-editing.pa-words-away) { grid-template-columns: 17rem 0rem minmax(34rem, 1fr); transition-delay: 0s; }
        & > .pd-book.pa-editing { display: contents; }
        & > .pd-book.pa-editing > * { grid-column: 2; box-sizing: border-box; min-width: 0; padding-inline: 1.5rem; transition: opacity .15s ease .2s, display .15s allow-discrete .2s; }
        & > .pd-book:not(.pa-editing) > .pd-container:has(.pa-table-of-contents:not(.pa-open)) { display: none; }
        & > .pd-book.pa-editing > .pd-front { position: fixed; z-index: 1; inset-block-start: calc(8px + 3 * ${({ theme }) => theme.space}); inset-inline-start: max(calc(8px + ${({ theme }) => theme.space}), calc(50vw - var(--front-width) / 2)); margin: 0; padding-inline: 2em; opacity: 0; pointer-events: none; transition: opacity .2s ease, display .2s allow-discrete; }
        & > .pd-book.pa-editing > .pd-running-head { box-sizing: border-box; min-block-size: calc(2 * ${({ theme }) => theme.space} + ${({ theme }) => theme.band}); align-items: center; padding-block: calc(2 * ${({ theme }) => theme.space}) 0; }
        & > .pd-book.pa-editing.pa-words-away > :not(.pd-illustrator):not(.pd-container:has(.pa-table-of-contents)) { display: none; opacity: 0; transition: opacity .08s ease, display .08s allow-discrete; }
        @starting-style { & > .pd-book.pa-editing > * { opacity: 0; } }
        & > .pd-book.pa-editing .pa-page.pa-open > .pd-listing { display: none; }
        & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents) { grid-column: 1; grid-row: 1 / span 99; position: sticky; top: calc(2 * ${({ theme }) => theme.space}); height: calc(100vh - 3 * ${({ theme }) => theme.space}); margin: calc(2 * ${({ theme }) => theme.space}) 2rem ${({ theme }) => theme.space} 0; overflow: auto; padding: 0; font-size: .86em; background: ${({ theme }) => theme.paleTint}; border: 1px solid ${({ theme }) => theme.hairline}; border-inline-start: 0; box-shadow: none; scrollbar-width: thin; scrollbar-color: transparent transparent; }
        & > .pd-book.pa-editing.pa-paper > .pd-container:has(.pa-table-of-contents) { background: ${({ theme }) => theme.paper}; box-shadow: inset -1px 0 0 color-mix(in srgb, ${({ theme }) => theme.ink} 8%, ${({ theme }) => theme.paper}); }
        & > .pd-book.pa-editing:is(.pa-band, .pa-rule, .pa-wash) > .pd-container:has(.pa-table-of-contents) { background: ${({ theme }) => theme.paper}; box-shadow: none; }
        & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents):hover { scrollbar-color: color-mix(in srgb, ${({ theme }) => theme.ink} 25%, transparent) transparent; }
        & > .pd-book.pa-editing .pa-table-of-contents.pa-page:not(.pa-open) { display: block; }
        & > .pd-book.pa-editing .pd-container:has(> .pa-table-of-contents) { display: block; }
        & > .pd-book.pa-editing .pd-container:has(> .pa-table-of-contents) > .pd-navigation { display: none; }
        & > .pd-book.pa-editing .pa-table-of-contents { margin-block: 0; }
        & > .pd-book.pa-editing .pa-table-of-contents .pd-title, & > .pd-book.pa-editing .pa-table-of-contents .pd-paragraph:has(> .pa-parenthetical), & > .pd-book.pa-editing .pa-table-of-contents .pa-parenthetical { display: none; }
        & > .pd-book.pa-editing > .pd-illustrator { display: grid; grid-column: 3; grid-row: 1 / span 99; grid-template-rows: auto minmax(0, 1fr); position: sticky; top: 0; height: 100vh; padding: calc(2 * ${({ theme }) => theme.space}) 2rem ${({ theme }) => theme.space}; margin-block: 0; background: ${({ theme }) => theme.paper}; }
        & > .pd-book.pa-editing > .pd-illustrator .pd-listing { margin: 0; min-height: 0; }
        & > .pd-book.pa-editing > .pd-illustrator .pd-pane { max-height: none; }
        & > .pd-book.pa-editing > .pd-illustrator > .pd-illustrations { display: grid; grid-auto-rows: minmax(0, 1fr); min-height: 0; position: relative; isolation: isolate; }
        & > .pd-book.pa-editing > .pd-illustrator > .pd-illustrations > .pd-drawn { display: grid; grid-auto-rows: minmax(0, 1fr); min-height: 0; }
        & > .pd-book.pa-editing > .pd-illustrator > .pd-illustrations > .pd-drawn:not(.pa-shown) { position: absolute; inset: 0; z-index: -1; content-visibility: hidden; }
        & > .pd-book.pa-editing.pa-popped-out > .pd-illustrator { position: fixed; inset: 0; z-index: 40; height: 100vh; padding: 0; }
        .pd-illustrator, .pa-table-of-contents .pd-files, .pa-table-of-contents .pd-canonical-interactive, .pa-table-of-contents .pd-toggle { display: none; }
        @media (width > ${({ theme }) => theme.mediumWidth}) {
            & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents), & > .pd-book.pa-editing > .pd-illustrator :is(.pd-pane, .pd-plates, .pd-previews) { overscroll-behavior: contain; }
        }
        @media (${({ theme }) => theme.narrowWidth} < width <= ${({ theme }) => theme.mediumWidth}) {
            &:has(> .pd-book.pa-editing), &:has(> .pd-book.pa-editing.pa-words-away) { grid-template-columns: 13rem minmax(0, 44rem); }
            & > .pd-book.pa-editing > * { padding-inline: 1.5rem 2.25rem; }
            & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents) { margin-inline-end: 1rem; }
            & > .pd-book.pa-editing:not(.pa-popped-out) > .pd-illustrator { grid-column: 2; grid-row: 100; position: static; height: auto; padding: 0 2.25rem calc(2 * ${({ theme }) => theme.space}) 1.5rem; }
            & > .pd-book.pa-editing > .pd-illustrator .pd-pane { max-height: 70vh; }
            & > .pd-book.pa-editing :is(.pd-paragraph-interactives, .pd-figure-interactives) .pd-tip { inset-inline: auto calc(100% + 6px); }
        }
        @media (max-width: ${({ theme }) => theme.narrowWidth}) {
            &:has(> .pd-book.pa-editing), &:has(> .pd-book.pa-editing.pa-words-away) { display: block; }
            & > .pd-book.pa-editing { display: block; margin-block: 0; }
            & > .pd-book.pa-editing > * { padding-inline: 12px 34px; }
            & > .pd-book.pa-editing :is(.pd-paragraph-interactives, .pd-figure-interactives) .pd-tip { inset-inline: auto calc(100% + 6px); }
            & > .pd-book.pa-editing .pd-diagram { margin-inline: -12px 0; padding: 25px 8px 16px; }
            & > .pd-book.pa-editing > .pd-running-head { min-block-size: calc(${({ theme }) => theme.space} + ${({ theme }) => theme.band}); padding-block-start: ${({ theme }) => theme.space}; }
            & .pd-running-head .pd-book-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            & .pd-running-head .pd-turns { flex: none; padding-inline-start: 1em; white-space: nowrap; }
            & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents) { display: none; transition: none; }
            & > .pd-book.pa-editing.pa-words-away > :not(.pd-illustrator):not(.pd-container:has(.pa-table-of-contents)) { display: revert; }
            & > .pd-book.pa-editing > .pd-illustrator { position: static; height: auto; padding: 0 0 ${({ theme }) => theme.space}; }
            & > .pd-book.pa-editing > .pd-illustrator .pd-pane { max-height: 70vh; }
            & > .pd-book.pa-editing > .pd-illustrator .pd-words-away-switch { display: none; }
        }
        @media (max-width: ${({ theme }) => theme.narrowWidth}) and (hover: none) {
            & > .pd-book.pa-editing > * { padding-inline: 20px; }
            & > .pd-book.pa-editing .pa-page .pd-interactives, & > .pd-book.pa-editing > .pd-illustrator .pd-illustrator-interactives { display: none; }
            & > .pd-book.pa-editing .pa-page .pa-margin::before, & > .pd-book.pa-editing .pa-page .pa-margin::after { content: none; }
            & > .pd-book.pa-editing .pd-diagram { margin-inline: 0; }
        }
    `;
    get editing(): boolean {
        const book = this.book;
        if (book === undefined) return false;
        const open = book.bookmark ?? book.cover;
        if (open === undefined || open.is($Cover) || open === book.synopsis || open.is($TableOfContents)) return false;
        if (book.is($EditorMode)) return true;
        return appendixOf(book).includes(open);
    }

    override note(): ReactNode {
        return (
            <link
                rel="stylesheet"
                href={this.stylesheet}
            />
        );
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-editor');
        if (writing instanceof $Book && this.editing) writing.classes.add(this, 'pa-editing');
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

export const EditorMode = $($EditorMode);
export const WordsAway = $($WordsAway);
export const WordsAwaySwitch = $($WordsAwaySwitch);
export const Editor = $($Editor);
