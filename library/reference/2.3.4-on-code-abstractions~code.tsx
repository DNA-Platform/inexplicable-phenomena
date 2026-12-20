import { ElementType } from 'react';
import { $ } from '@dna-platform/chemistry';
import { binder } from '@dna-platform/public';
import { $Abstraction, Entry, Glossary } from './2.3.3-on-abstractions~code.tsx';
import { glossary } from './2.3.4-on-code-abstractions~glossary.tsx';

const addressOf = (entry: Entry): string | undefined => entry.reference === '' ? undefined : binder.reference(entry.reference)?.identifier;

const library = new Glossary(glossary, addressOf);

export class $CodeAbstraction extends $Abstraction {
    override get component(): ElementType { return CodeAbstraction; }
    override get glossary(): Glossary { return library; }
}

export const CodeAbstraction = $($CodeAbstraction);
