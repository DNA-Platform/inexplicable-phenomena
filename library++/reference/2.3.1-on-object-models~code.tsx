import { ElementType, KeyboardEvent, ReactNode } from 'react';
import { $, $Chemical } from '@dna-platform/chemistry';
import { $Figure, $Writing } from '@dna-platform/public';
import { $Listing } from './2.4.4-on-listings~code.tsx';
import { $Option, Switch as switchOf } from './2.4.6-on-switches~code.tsx';
import { notes } from './1.7-on-margins~code.tsx';
import { Square as square } from './3.4-on-squares~code.tsx';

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
    $noting = '';
    protected drafts: Record<string, string> = {};
    get model(): Class[] {
        try {
            return JSON.parse(this.contents).classes ?? [];
        } catch {
            return [];
        }
    }
    get folded(): string[] { return this.$folded === '' ? [] : this.$folded.split('\n'); }
    get shown(): string[] { return this.$shown === '' ? [] : this.$shown.split('\n'); }
    get noting(): string[] { return !notes.shown || this.$noting === '' ? [] : this.$noting.split('\n'); }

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
                const named = model.find(one => one.id === root);
                return named === undefined ? model.filter(one => one.name === root).slice(0, 1) : [named];
            });
        const ids = new Set(model.map(one => one.id));
        return model.filter(one => !ids.has(this.under(one)));
    }

    children(of: Class, model: Class[]): Class[] {
        return model.filter(one => this.under(one) === of.id).sort((one, other) => one.name.localeCompare(other.name));
    }

    override write(): ReactNode {
        const model = this.model;
        return this.roots(model).map(one => this.card(one, 0, model));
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
        const Square = $(square);
        return (
            <Square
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
        this.$folded = (folded.includes(id) ? folded.filter(one => one !== id) : [...folded, id]).join('\n');
    }

    show(id: string): void {
        const shown = this.shown;
        this.$shown = (shown.includes(id) ? shown.filter(one => one !== id) : [...shown, id]).join('\n');
    }

    note(id: string): void {
        const noting = this.noting;
        if (noting.includes(id) && this.drafts[id] !== undefined) this.wrote(id, this.drafts[id]);
        this.$noting = (noting.includes(id) ? noting.filter(one => one !== id) : [...noting, id]).join('\n');
    }

    wrote(id: string, text: string): void {
        notes.write(id, text);
        delete this.drafts[id];
    }

    key(event: KeyboardEvent<HTMLTextAreaElement>, id: string): void {
        if (event.key !== 'Escape') return;
        event.currentTarget.blur();
        this.$noting = this.noting.filter(one => one !== id).join('\n');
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
