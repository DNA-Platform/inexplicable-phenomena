import { ElementType, KeyboardEvent, ReactNode } from 'react';
import { $, $Chemical } from '@dna-platform/chemistry';
import { $Append, $Figure, $Writing } from '@dna-platform/public';
import { appendixFile } from './2.4.1-on-appendices~code.tsx';
import { $Listing } from './2.4.4-on-listings~code.tsx';
import { $Option, Switch as switchOf } from './2.4.6-on-switches~code.tsx';
import { notes } from './1.7-on-margins~code.tsx';
import { CanonicalInteractive as canonicalInteractive } from './3.3-on-interactives~code.tsx';

export interface Member {
    kind: string;
    name: string;
    signature: string;
    scope: string;
    override?: boolean;
    planned?: boolean;
}

export interface Class {
    id: string;
    name: string;
    base: string;
    baseId: string;
    plannedBase?: string;
    plannedBaseId?: string;
    where: string;
    file: string;
    chapter: string;
    standing: string;
    was?: string;
    says: string[];
    members: Member[];
}

export type Term = 'is a' | 'on' | 'type' | 'has many' | 'has one' | 'subclass';

export interface Relation {
    term: Term;
    object: Class;
    members: string[];
}

const levels = ['$Book', '$Chapter', '$Section', '$Paragraph', '$Sentence', '$Word', '$Letter'];

export class Model {
    classes: Class[];
    protected identified: Map<string, Class>;
    protected named = new Map<string, Class[]>();

    constructor(classes: Class[], places: string[] = []) {
        this.classes = classes;
        this.identified = new Map([...classes].reverse().map(declaration => [declaration.id, declaration] as const));
        for (const declaration of classes) {
            const key = this.key(declaration.name);
            this.named.set(key, [...(this.named.get(key) ?? []), declaration]);
        }
        for (const declarations of this.named.values()) declarations.sort((a, b) => places.indexOf(a.where) - places.indexOf(b.where));
    }

    find(name: string, chapter?: string): Class | undefined {
        const declarations = this.named.get(this.key(name)) ?? [];
        return declarations.find(declaration => chapter !== undefined && declaration.chapter === chapter) ?? declarations[0];
    }

    name(of: Class): string {
        return of.name.slice(1).replace(/([a-z])([A-Z])/gu, '$1 $2').replace(/ Of /gu, ' of ');
    }

    declarations(of: Class): Class[] {
        const base = this.identified.get(of.baseId);
        return base === undefined || base.name !== of.name ? [of] : [of, ...this.declarations(base)];
    }

    base(of: Class): Class | undefined {
        const declarations = this.declarations(of);
        return this.identified.get(declarations[declarations.length - 1].baseId);
    }

    relations(of: Class): Relation[] {
        const declarations = this.declarations(of);
        const bases = new Set<Class | undefined>(declarations);
        const base = this.base(of);
        const on = declarations.map(declaration => this.on(declaration)).find(Boolean);
        const annotated = on === undefined ? undefined : this.find(on);
        const name = this.name(of).toLowerCase();
        const others = this.classes.filter(declaration => declaration.name !== of.name && declaration.standing !== 'struck');
        const types = others.filter(declaration => this.on(declaration) === name);
        const subclasses = others.filter(declaration => bases.has(this.base(declaration)) || declaration.plannedBase === of.name);
        return [
            ...this.relate('is a', base === undefined ? [] : [base]),
            ...this.relate('on', annotated === undefined ? [] : [annotated]),
            ...this.relate('type', this.distinct(types)),
            ...this.composition(of, declarations),
            ...this.relate('subclass', this.distinct(subclasses)),
        ];
    }

    protected key(name: string): string {
        return name.replace(/[^A-Za-z]/gu, '').toLowerCase();
    }

    protected relate(term: Term, objects: Class[]): Relation[] {
        return objects.map(object => ({ term, object, members: [] }));
    }

    protected distinct(declarations: Class[]): Class[] {
        return [...new Set(declarations.map(declaration => declaration.name))].flatMap(name => this.find(name) ?? []);
    }

    protected on(of: Class): string | undefined {
        return of.says.map(sentence => /is an annotation on (?:a|an|the) (.+)$/u.exec(sentence)?.[1]).find(Boolean);
    }

    protected composition(of: Class, declarations: Class[]): Relation[] {
        const relations = new Map<string, Relation>();
        for (const member of declarations.flatMap(declaration => declaration.members)) {
            const type = this.type(member);
            const object = type === undefined || type.name === of.name ? undefined : this.find(type.name);
            if (type === undefined || object === undefined) continue;
            const term: Term = type.many ? 'has many' : 'has one';
            const relation = relations.get(`${term} ${object.name}`) ?? { term, object, members: [] };
            const name = member.name.replace(/^[$_]+/u, '');
            if (!relation.members.includes(name)) relation.members.push(name);
            relations.set(`${term} ${object.name}`, relation);
        }
        const level = levels.indexOf(of.name);
        const next = level === -1 ? undefined : this.find(levels[level + 1] ?? '');
        if (next !== undefined && !relations.has(`has many ${next.name}`)) relations.set(`has many ${next.name}`, { term: 'has many', object: next, members: [] });
        return [...relations.values()].sort((a, b) => Number(a.members.length > 0) - Number(b.members.length > 0) || Number(b.term === 'has many') - Number(a.term === 'has many'));
    }

    protected type(member: Member): { name: string; many: boolean } | undefined {
        if (member.kind !== 'getter' && member.kind !== 'field') return undefined;
        const colon = member.kind === 'getter' ? member.signature.lastIndexOf('):') : member.signature.indexOf(':');
        if (colon === -1) return undefined;
        const type = member.signature.slice(colon + 1);
        const [, name] = /\$([A-Za-z]+)/u.exec(type) ?? [];
        return name === undefined ? undefined : { name: `$${name}`, many: type.includes('[]') };
    }
}

export class $Detailed extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-detailed');
    }
}

export class $Hierarchy extends $Figure {
    override $identifier = 'model';
    override $type = '.json';
    $root = '';
    $depth = 0;
    $margin = false;
    $folded = '';
    $shown = '';
    protected drafts: Record<string, string> = {};
    protected _file?: $Append;
    override get append(): $Append | undefined { return this._file ??= super.append ?? appendixFile(this.chapter, this.$identifier, this.$type); }
    get model(): Class[] {
        try {
            return JSON.parse(this.contents).classes ?? [];
        } catch {
            return [];
        }
    }
    get folded(): string[] { return this.$folded === '' ? [] : this.$folded.split('\n'); }
    get shown(): string[] { return this.$shown === '' ? [] : this.$shown.split('\n'); }
    get noting(): string[] { return notes.shown ? notes.open : []; }

    $Hierarchy(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    under(of: Class): string {
        return of.plannedBaseId ?? of.baseId;
    }

    roots(model: Class[]): Class[] {
        if (this.$root !== '')
            return this.$root.split(/\s+/u).filter(Boolean).flatMap(root => {
                const named = model.find(declaration => declaration.id === root);
                return named === undefined ? model.filter(declaration => declaration.name === root).slice(0, 1) : [named];
            });
        const ids = new Set(model.map(declaration => declaration.id));
        return model.filter(declaration => !ids.has(this.under(declaration)));
    }

    children(of: Class, model: Class[]): Class[] {
        return model.filter(declaration => this.under(declaration) === of.id).sort((a, b) => a.name.localeCompare(b.name));
    }

    override write(): ReactNode {
        const model = this.model;
        return this.roots(model).map(root => this.card(root, 0, model));
    }

    card(of: Class, level: number, model: Class[]): ReactNode {
        const children = this.$depth > 0 && level >= this.$depth ? [] : this.children(of, model);
        const folded = this.folded.includes(of.id);
        const shown = this.shown.includes(of.id);
        const note = notes.shown ? notes.of(of.id) : '';
        const className = ['pd-card', `pd-${of.standing}`, folded ? 'pd-folded' : '', shown ? 'pd-shown' : '', note !== '' ? 'pd-noted' : ''].filter(Boolean).join(' ');
        return (
            <div
                key={of.id}
                className={className}
                data-class={of.id}
            >
                <div className="pd-card-head">
                    <button
                        type="button"
                        className="pd-fold"
                        aria-expanded={!folded}
                        aria-label={`the classes under ${of.name}`}
                        disabled={children.length === 0}
                        onClick={() => this.fold(of.id)}
                    />
                    <button
                        type="button"
                        className="pd-class"
                        aria-pressed={shown}
                        onClick={() => this.show(of.id)}
                    >
                        {of.name}
                    </button>
                    {level === 0 && of.base !== '' ? this.base(of) : null}
                    {level > 0 && of.name === of.base ? this.place(of) : null}
                    {this.standing(of)}
                    {this.$margin ? this.square(of) : null}
                </div>
                <div className="pd-members">
                    {of.says.map(said => (
                        <span
                            key={said}
                            className="pd-says"
                        >
                            {said}
                        </span>
                    ))}
                    {of.members.map(member => (
                        <span
                            key={`${member.kind} ${member.name}`}
                            className={['pd-member', `pd-${member.kind}`, `pd-${member.scope}`, member.planned ? 'pd-planned' : '', member.override ? 'pd-override' : ''].filter(Boolean).join(' ')}
                        >
                            {member.signature}
                        </span>
                    ))}
                </div>
                {this.noting.includes(of.id) ? this.writing(of, note) : null}
                {children.length > 0 ? (
                    <div className="pd-children">
                        {children.map(child => this.card(child, level + 1, model))}
                    </div>
                ) : null}
            </div>
        );
    }

    base(of: Class): ReactNode {
        const under = this.under(of);
        const place = under.split('/')[0];
        return (
            <span className="pd-base">
                {`extends ${of.plannedBase ?? of.base}${place === of.where ? '' : ` (${place})`}`}
            </span>
        );
    }

    place(of: Class): ReactNode {
        return (
            <span className="pd-base">
                {`(${of.where})`}
            </span>
        );
    }

    standing(of: Class): ReactNode {
        const said = of.standing === 'planned' ? 'planned' : of.standing === 'struck' ? 'goes' : of.was === undefined ? '' : `was ${of.was}`;
        const base = of.plannedBase === undefined ? '' : `extends ${of.base} today`;
        const text = [said, base].filter(Boolean).join(', ');
        if (text === '') return null;
        return (
            <span className="pd-remark">
                {text}
            </span>
        );
    }

    square(of: Class): ReactNode {
        if (!notes.shown) return null;
        const CanonicalInteractive = $(canonicalInteractive);
        return (
            <CanonicalInteractive
                pressed={this.noting.includes(of.id)}
                label={`a note on ${of.name}`}
                press={() => this.note(of.id)}
            />
        );
    }

    writing(of: Class, note: string): ReactNode {
        return (
            <textarea
                className="pd-note"
                aria-label={`the note on ${of.name}`}
                defaultValue={note}
                autoFocus
                onChange={event => { this.drafts[of.id] = event.currentTarget.value; }}
                onBlur={event => this.wrote(of.id, event.currentTarget.value)}
                onKeyDown={event => this.key(event, of.id)}
            />
        );
    }

    fold(id: string): void {
        const folded = this.folded;
        this.$folded = (folded.includes(id) ? folded.filter(other => other !== id) : [...folded, id]).join('\n');
    }

    show(id: string): void {
        const shown = this.shown;
        this.$shown = (shown.includes(id) ? shown.filter(other => other !== id) : [...shown, id]).join('\n');
    }

    note(id: string): void {
        const noting = this.noting;
        if (noting.includes(id) && this.drafts[id] !== undefined) this.wrote(id, this.drafts[id]);
        notes.expand(id, !noting.includes(id));
    }

    wrote(id: string, text: string): void {
        notes.write(id, text);
        delete this.drafts[id];
    }

    key(event: KeyboardEvent<HTMLTextAreaElement>, id: string): void {
        if (event.key !== 'Escape') return;
        event.currentTarget.blur();
        notes.expand(id, false);
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-hierarchy');
    }
}

export class $ObjectModel extends $Listing {
    override $identifier = 'model';
    override $type = '.json';
    override get component(): ElementType { return objectModel; }

    override write(): ReactNode {
        const file = this.openFile;
        if (file === undefined || this.hidden) return null;
        const Hierarchy = $(hierarchy);
        return (
            <>
                {this.options()}
                <div className="pd-pane">
                    <Hierarchy margin />
                </div>
            </>
        );
    }

    override options(): ReactNode {
        const Switch = $(switchOf);
        return (
            <span className="pd-options">
                <Switch annotation={detailed}>
                    members
                </Switch>
            </span>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-object-model', 'pd-illustration');
    }
}

export const Detailed = $($Detailed);
export const Hierarchy = $($Hierarchy);
export const ObjectModel = $($ObjectModel);

const detailed = Detailed;
const hierarchy = Hierarchy;
const objectModel = ObjectModel;
