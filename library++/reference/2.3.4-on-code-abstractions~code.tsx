import { ElementType } from 'react';
import { $ } from '@dna-platform/chemistry';
import { binder, identifier } from '@dna-platform/public';
import { $Abstraction, Entry, Glossary } from './2.3.3-on-abstractions~code.tsx';
import captured from './2.3.4-on-code-abstractions~glossary.json';

const books: Record<string, { name: string; identifier: string } | undefined> = {
    manual: binder.reference('$[[ Public Reference Manual ]]'),
    package: binder.reference('$[[ Public Reference Manual ]]'),
    planned: binder.reference('$[[ Public Designs ]]'),
    identity: binder.reference('$[[ Public Identity ]]'),
};

const addressOf = (entry: Entry): string | undefined => {
    const book = books[entry.where];
    const chapter = entry.chapter !== '' ? entry.chapter : entry.where === 'package' ? 'On Public' : '';
    if (book === undefined || chapter === '') return undefined;
    return `${book.identifier.split('#')[0]}#${identifier.slug(chapter)}`;
};

const library = new Glossary(captured.classes, addressOf);

export class $CodeAbstraction extends $Abstraction {
    override get component(): ElementType { return CodeAbstraction; }
    override get glossary(): Glossary { return library; }
}

export const CodeAbstraction = $($CodeAbstraction);
