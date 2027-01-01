import { ElementType, Fragment, HTMLAttributes, KeyboardEvent, ReactNode, SyntheticEvent } from 'react';
import { $, $Chemical } from '@dna-platform/chemistry';
import { $Append, $Composition, binder, html } from '@dna-platform/public';
import { $Abstraction, $Diagram, PlateGrid, Grid, Entry, Glossary, Piece, Plate, Position, chapterDiagrams, parsePlates } from './2.3.3-on-abstractions~code.tsx';
import { Class, Model, Relation } from './2.3.1-on-object-models~code.tsx';
import { glossary } from './2.3.4-on-code-abstractions~glossary.tsx';
import { appendixFile } from './2.4.1-on-appendices~code.tsx';

const entryAddress = (entry: Entry): string | undefined => entry.reference === '' ? undefined : binder.reference(entry.reference)?.identifier;

const library = new Glossary(glossary, entryAddress);

const places = ['manual', 'package', 'identity', 'planned'];

const models = new WeakMap<$Append, Model>();

const countText = (rest: number, first: number): string => rest > 0 ? `… ${rest} more` : `… first ${first}`;

const wordKey = (text: string): string => text.replace(/[^A-Za-z]/gu, '').toLowerCase().replace(/s$/u, '');

const plainText = (art: Grid): string => art.rows.map(row => `${row.map(piece => piece.text).join('')}\n`).join('');

export interface Count extends Piece {
    term: string;
}

interface Listed {
    name: string;
    mark: string;
    before: Piece[];
    after: Piece[];
}

interface List {
    term: string;
    head: Piece[];
    classes: Listed[];
    slots: number;
}

interface Column {
    list: List;
    first: boolean;
    broad: number;
    offset: number;
    room: number;
    rows: Piece[][];
}

export class ClassGrid implements Grid {
    rows: Piece[][] = [];
    width = 0;
    protected declaration: Class;
    protected model: Model;
    protected glossary: Glossary;
    protected shown: Record<string, number>;
    protected characters: number;
    protected get name(): string { return this.model.name(this.declaration); }
    protected get stem(): number { return Math.floor((this.name.length + 2) / 2) + 1; }

    constructor(declaration: Class, model: Model, glossary: Glossary, shown: Record<string, number> = {}, characters = 53) {
        this.declaration = declaration;
        this.model = model;
        this.glossary = glossary;
        this.shown = shown;
        this.characters = characters;
        const columns = this.columns(this.lists(model.relations(declaration)));
        this.rows = [...this.box(columns.length > 0), ...columns];
        this.width = Math.max(0, ...this.rows.map(row => this.length(row)));
    }

    protected box(joined: boolean): Piece[][] {
        const name = this.name;
        const base = this.model.base(this.declaration);
        const width = name.length + 2;
        const stem = this.stem;
        const top = [this.edge(`┌${'─'.repeat(width)}┐`, name)];
        const middle = [this.edge('│', name), this.inside(name, 'pa-subject'), this.edge('│', name)];
        const bottom = [this.edge(joined ? `└${'─'.repeat(stem - 1)}┬${'─'.repeat(width - stem)}┘` : `└${'─'.repeat(width)}┘`, name)];
        if (base === undefined) return [top, middle, bottom];
        const superclass = this.model.name(base);
        const gap = Math.max(22, width + 12) - (width + 2);
        const before = Math.floor((gap - 4) / 2);
        top.push(this.plain(' '.repeat(before)), this.marked('is a', 'pd-r pd-k'), this.plain(' '.repeat(gap - 4 - before)), this.edge(`┌${'─'.repeat(superclass.length + 2)}┐`, superclass));
        middle.push(this.plain(' '), this.marked('─'.repeat(gap - 3), 'pd-k'), this.marked('▷', 'pd-x pd-k'), this.plain(' '), this.edge('│', superclass), this.inside(superclass), this.edge('│', superclass));
        bottom.push(this.plain(' '.repeat(gap)), this.edge(`└${'─'.repeat(superclass.length + 2)}┘`, superclass));
        return [top, middle, bottom];
    }

    protected lists(relations: Relation[]): List[] {
        const has = relations.filter(relation => relation.term === 'has many' || relation.term === 'has one');
        const lists: List[] = [
            { term: 'on', head: [this.marked('on', 'pd-r')], classes: relations.filter(relation => relation.term === 'on').map(relation => this.listed(relation.object)), slots: 1 },
            { term: 'type', head: [this.marked('types', 'pd-r')], classes: relations.filter(relation => relation.term === 'type').map(relation => this.type(relation.object)), slots: 1 },
            { term: 'has', head: [this.marked('◆', 'pd-x pd-d'), this.plain(' '), this.marked('has', 'pd-r pd-d')], classes: has.map(relation => this.listed(relation.object, [this.marked(relation.term === 'has many' ? 'many' : 'one ', 'pd-r pd-d'), this.plain('  ')])), slots: 1 },
            { term: 'subclass', head: [this.marked('△', 'pd-x pd-k'), this.plain(' '), this.marked('subclasses', 'pd-r pd-k')], classes: relations.filter(relation => relation.term === 'subclass').map(relation => this.listed(relation.object, [], relation.object.plannedBase === this.declaration.name)), slots: 1 },
        ];
        return lists.filter(list => list.classes.length > 0);
    }

    protected columns(lists: List[]): Piece[][] {
        if (lists.length === 0) return [];
        let arranged = this.arrange(lists);
        for (let free = 3 - lists.length; free > 0; free -= 1) {
            const longest = lists.reduce<List | undefined>((most, list) => list.classes.length - 3 * list.slots > (most === undefined ? 0 : most.classes.length - 3 * most.slots) ? list : most, undefined);
            if (longest === undefined) break;
            longest.slots += 1;
            const wider = this.arrange(lists);
            if (wider.across > this.characters) {
                longest.slots -= 1;
                break;
            }
            arranged = wider;
        }
        const { columns } = arranged;
        const edge = Math.max(this.characters, arranged.across);
        columns.forEach((column, index) => { column.room = index === columns.length - 1 ? edge - column.offset : columns[index + 1].offset - column.offset - 2; });
        const across = Math.max(arranged.across, ...lists.map(list => this.fill(list, columns.filter(column => column.list === list))));
        return [...this.rail(columns), ...this.lines(columns, across)];
    }

    protected arrange(lists: List[]): { columns: Column[]; across: number } {
        const columns: Column[] = [];
        for (const list of lists) {
            const first = list.classes.slice(0, 3 * list.slots);
            for (let slot = 0; slot < list.slots; slot += 1) {
                const rows = [slot === 0 ? list.head : [], ...first.slice(3 * slot, 3 * slot + 3).map(listed => this.whole(listed))];
                if (slot > 0 && rows.length === 1) break;
                if (slot === 0 && list.classes.length > first.length) rows.push(this.count(list, list.classes.length - first.length, first.length));
                columns.push({ list, first: slot === 0, broad: Math.max(...rows.map(row => this.length(row))), offset: 0, room: 0, rows: [] });
            }
        }
        const least = columns.length > 2 ? 14 : 18;
        let offset = 0;
        for (const column of columns) {
            column.offset = offset;
            offset += Math.max(least, column.broad) + 4;
        }
        return { columns, across: Math.max(this.stem + 1, ...columns.map(column => column.offset + column.broad)) };
    }

    protected fill(list: List, columns: Column[]): number {
        const groups: { rows: Piece[][][]; classes: number }[] = [];
        let at = 0;
        while (at < list.classes.length) {
            const from = at;
            const rows: Piece[][][] = columns.map(() => []);
            columns.forEach((column, index) => {
                while (at < list.classes.length) {
                    const listed = list.classes[at];
                    const lines = this.length(this.whole(listed)) <= column.room ? [this.whole(listed)] : this.halved(listed);
                    if (rows[index].length + lines.length > 3) break;
                    rows[index].push(...lines);
                    at += 1;
                }
            });
            groups.push({ rows, classes: at - from });
        }
        const turned = (this.shown[list.term] ?? 0) % groups.length;
        const group = groups[turned];
        const rest = groups.slice(turned + 1).reduce((classes, each) => classes + each.classes, 0);
        columns.forEach((column, index) => {
            column.rows = [column.first ? list.head : [], ...group.rows[index]];
            while (column.first && groups.length > 1 && column.rows.length < 4) column.rows.push([]);
            if (column.first && groups.length > 1) column.rows.push(this.count(list, rest, groups[0].classes));
        });
        return Math.max(0, ...columns.flatMap((column, index) => groups.flatMap(each => each.rows[index].map(row => column.offset + this.length(row)))));
    }

    protected rail(columns: Column[]): Piece[][] {
        const offsets = columns.filter(column => column.first).map(column => column.offset);
        const last = offsets[offsets.length - 1];
        const stem = this.stem;
        const rail = Array.from({ length: Math.max(last, stem) + 1 }, () => '─');
        offsets.forEach((offset, index) => { rail[offset] = index === 0 ? '┌' : offset === last ? '┐' : '┬'; });
        rail[stem] = stem > last ? '┘' : offsets.includes(stem) ? '┼' : '┴';
        return [[this.plain(' '.repeat(stem)), this.marked('│', 'pd-l')], [this.marked(rail.join(''), 'pd-l')]];
    }

    protected lines(columns: Column[], across: number): Piece[][] {
        const lines: Piece[][] = [];
        const deep = Math.max(...columns.map(column => column.rows.length));
        for (let row = 0; row < deep; row += 1) {
            const line: Piece[] = [];
            let filled = 0;
            for (const column of columns) {
                const pieces = column.rows[row] ?? [];
                if (pieces.length === 0) continue;
                if (column.offset > filled) line.push(this.plain(' '.repeat(column.offset - filled)));
                line.push(...pieces);
                filled = column.offset + this.length(pieces);
            }
            if (row === 0 && across > filled) line.push(this.plain(' '.repeat(across - filled)));
            lines.push(line);
        }
        return lines;
    }

    protected listed(of: Class, before: Piece[] = [], planned = false): Listed {
        const name = this.model.name(of);
        const gloss = this.glossary.find(name);
        return { name, mark: ['pd-n', `pd-${gloss?.tone ?? 'tw'}`, planned || gloss?.planned ? 'pd-p' : ''].filter(Boolean).join(' '), before, after: [] };
    }

    protected type(of: Class): Listed {
        const name = this.model.name(of);
        const tone = this.glossary.find(name)?.tone === 'tm' ? 'tm' : 'ty';
        return { name, mark: `pd-t pd-${tone} pd-chip`, before: [this.marked('‹', `pd-b pd-${tone} pd-chip`)], after: [this.marked('›', `pd-b pd-${tone} pd-chip`)] };
    }

    protected whole(listed: Listed): Piece[] {
        return [...listed.before, { text: listed.name, mark: listed.mark, name: listed.name }, ...listed.after];
    }

    protected halved(listed: Listed): Piece[][] {
        const lead = this.length(listed.before);
        const indent = Math.max(2, lead);
        const longer = (at: number): number => Math.max(lead + at, indent + listed.name.length - at - 1 + this.length(listed.after));
        const spaces = [...listed.name.matchAll(/ /gu)].map(match => match.index);
        if (spaces.length === 0) return [this.whole(listed)];
        const at = spaces.reduce((best, each) => longer(each) < longer(best) ? each : best);
        return [
            [...listed.before, { text: listed.name.slice(0, at), mark: listed.mark, name: listed.name }],
            [this.plain(' '.repeat(indent)), { text: listed.name.slice(at + 1), mark: listed.mark, name: listed.name }, ...listed.after],
        ];
    }

    protected count(list: List, rest: number, first: number): Count[] {
        return [{ text: countText(rest, first), mark: 'pd-c', term: list.term }];
    }

    protected edge(text: string, name: string): Piece {
        return { text, mark: `pd-f pd-${this.glossary.find(name)?.tone ?? 'tw'}` };
    }

    protected inside(name: string, mark = ''): Piece {
        const gloss = this.glossary.find(name);
        const named = ['pd-n', `pd-${gloss?.tone ?? 'tw'}`, gloss?.planned ? 'pd-p' : '', mark].filter(Boolean).join(' ');
        return { text: ` ${name} `, mark: 'pd-in', parts: [this.plain(' '), { text: name, mark: named, name }, this.plain(' ')] };
    }

    protected marked(text: string, mark: string): Piece {
        return { text, mark };
    }

    protected plain(text: string): Piece {
        return { text, mark: '' };
    }

    protected length(pieces: Piece[]): number {
        return pieces.reduce((length, piece) => length + [...piece.text].length, 0);
    }
}

export class $CodeAbstraction extends $Abstraction {
    protected _modelFile?: $Append;
    override get component(): ElementType { return CodeAbstraction; }
    override get glossary(): Glossary { return library; }
    get model(): Model | undefined {
        const file = this._modelFile ??= this.appends.find(append => append.$identifier === 'model' && append.$type === '.json') ?? appendixFile(this.chapter, 'model', '.json');
        if (file === undefined) return undefined;
        const model = models.get(file) ?? this.read(file);
        models.set(file, model);
        return model;
    }

    override figure(plate: Plate, diagram: $Diagram): ReactNode {
        const model = this.model;
        if (model === undefined) return super.figure(plate, diagram);
        const [name] = diagram.opened.slice(-1);
        const declaration = name === undefined ? undefined : model.find(name);
        const index = parsePlates(diagram.contents).findIndex(other => other.name === plate.name);
        const art = new PlateGrid(plate.characters, this.glossary);
        if (declaration === undefined) return (
            <section
                ref={element => diagram.listen(element)}
                className="pd-plate"
                data-diagram={plate.name}
                style={this.columns(art)}
            >
                {this.heading(this.bracketed(plate))}
                {this.art(art, index, diagram)}
                {this.caption(diagram)}
            </section>
        );
        const Definition = $(definition);
        const grid = new ClassGrid(declaration, model, this.glossary, Object.fromEntries(['on', 'type', 'has', 'subclass'].map(list => [list, diagram.shown(list)])));
        return (
            <>
                <section
                    ref={element => diagram.listen(element)}
                    className="pd-plate"
                    data-diagram={plate.name}
                    data-class={model.name(declaration)}
                    style={this.columns(grid.width > art.width ? grid : art)}
                    onKeyDown={event => this.key(event, diagram)}
                >
                    {this.heading(this.opened(plate, diagram))}
                    <div className="pd-frame">
                        <div
                            className="pd-rest"
                            aria-hidden="true"
                        >
                            <pre className="pd-art">
                                {plainText(art)}
                            </pre>
                        </div>
                        {this.art(grid, index, diagram)}
                    </div>
                    {this.caption(diagram)}
                </section>
                <Definition
                    abstraction={this}
                    diagram={diagram}
                    declaration={declaration}
                />
            </>
        );
    }

    opened(plate: Plate, diagram: $Diagram): ReactNode {
        const names = ['', ...diagram.opened];
        return (
            <span className="pd-on pd-opened">
                {'[ '}
                {names.map((name, index) => (
                    <Fragment key={index}>
                        {index === 0 ? null : ' › '}
                        {index === names.length - 1 ? name : (
                            <span
                                role="button"
                                tabIndex={0}
                                onClick={event => this.press(event, name, diagram)}
                                onKeyDown={event => this.key(event, diagram, name)}
                            >
                                {name === '' ? plate.name : name}
                            </span>
                        )}
                    </Fragment>
                ))}
                {' ]'}
            </span>
        );
    }

    override piece(piece: Piece & Partial<Count>, key: number, at: Position, diagram?: $Diagram): ReactNode {
        const term = piece.term;
        if (term === undefined || diagram === undefined) return super.piece(piece, key, at, diagram);
        return (
            <span
                key={key}
                className={`${piece.mark} pd-count`}
                role="button"
                tabIndex={0}
                onClick={() => diagram.show(term)}
                onKeyDown={event => event.key === 'Enter' || event.key === ' ' ? diagram.show(term) : undefined}
            >
                {piece.text}
            </span>
        );
    }

    override attributes(name: string, diagram?: $Diagram, at?: Position): HTMLAttributes<HTMLElement> {
        if (this.model === undefined) return {};
        if (diagram === undefined) return at === undefined ? {} : { onClick: event => this.openOnPage(event, name, this.plates[at.plate]) };
        const linked = this.glossary.find(name)?.address !== undefined;
        return {
            ...(linked ? {} : { role: 'button', tabIndex: 0 }),
            onClick: event => this.press(event, name, diagram),
            onKeyDown: event => this.key(event, diagram, name),
        };
    }

    override declared(text: string, diagram: $Diagram): string | undefined {
        const drawn = diagram.drawn;
        if (drawn === undefined) return undefined;
        const pieces = new PlateGrid(drawn.characters, this.glossary).rows.flat().flatMap(piece => piece.parts ?? [piece]);
        const named = pieces.find(piece => piece.name !== undefined && wordKey(piece.name) === wordKey(text));
        return named?.name === undefined ? undefined : this.singular(named.name);
    }

    protected singular(name: string): string | undefined {
        return [name, name.replace(/s$/u, '')].find(each => this.model?.find(each) !== undefined);
    }

    protected native(event: SyntheticEvent): boolean {
        const native = event.nativeEvent;
        return native instanceof MouseEvent && (native.ctrlKey || native.metaKey || native.shiftKey || native.button !== 0);
    }

    openOnPage(event: SyntheticEvent, name: string, plate: Plate): void {
        const diagram = this.plateDiagram(plate);
        const declared = this.singular(name);
        if (diagram === undefined || declared === undefined || this.native(event)) return;
        event.preventDefault();
        event.stopPropagation();
        this.go(this.address(plate));
        diagram.rest();
        diagram.open(declared);
    }

    press(event: SyntheticEvent, name: string, diagram: $Diagram): void {
        const declared = name === '' ? '' : this.singular(name);
        if (declared === undefined || this.native(event)) return;
        event.preventDefault();
        if (declared === '') diagram.rest();
        else diagram.open(declared);
        this.dim(diagram);
    }

    key(event: KeyboardEvent, diagram: $Diagram, name?: string): void {
        if (name !== undefined && (event.key === 'Enter' || event.key === ' ')) this.press(event, name, diagram);
        if (name !== undefined || event.key !== 'Escape' || diagram.opened.length === 0) return;
        event.stopPropagation();
        diagram.back();
        this.dim(diagram);
    }

    protected read(file: $Append): Model {
        try {
            return new Model(JSON.parse(html.copy(file.text)).classes ?? [], places);
        } catch {
            return new Model([], places);
        }
    }
}

export class $Definition extends $Composition {
    $abstraction: $CodeAbstraction | undefined = undefined;
    $diagram: $Diagram | undefined = undefined;
    $declaration: Class | undefined = undefined;

    $Definition(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const abstraction = this.$abstraction;
        const declaration = this.$declaration;
        const model = abstraction?.model;
        if (abstraction === undefined || declaration === undefined || model === undefined) return null;
        const name = model.name(declaration);
        const gloss = abstraction.glossary.find(name);
        const relations = model.relations(declaration);
        return (
            <>
                <p>
                    <span className="pd-definition-name">
                        {name}
                    </span>
                    {declaration.standing === 'planned' ? (
                        <span className="pd-definition-standing">
                            planned
                        </span>
                    ) : null}
                    {gloss?.says ?? ''}
                </p>
                {this.relations(relations.filter(relation => relation.term === 'is a' || relation.term === 'on'), relations.filter(relation => relation.term === 'type'), model)}
                {this.members(relations.filter(relation => relation.term === 'has many' || relation.term === 'has one'), model)}
                {this.subclasses(relations.filter(relation => relation.term === 'subclass'), model)}
                {this.references(name, gloss?.address)}
            </>
        );
    }

    relations(relations: Relation[], types: Relation[], model: Model): ReactNode {
        if (relations.length + types.length === 0) return null;
        const shown = this.shown(types, 'types');
        return (
            <p className="pd-relations">
                {[...relations, ...shown].map(relation => (
                    <span
                        key={`${relation.term} ${relation.object.id}`}
                        className={relation.term === 'type' ? 'pd-relation pa-type' : 'pd-relation'}
                        {...this.attributes(model.name(relation.object))}
                    >
                        {relation.term === 'type' ? null : (
                            <span className="pd-term">
                                {relation.term}
                            </span>
                        )}
                        {relation.term === 'type' ? `‹${model.name(relation.object)}›` : (
                            <span>
                                {model.name(relation.object)}
                            </span>
                        )}
                    </span>
                ))}
                {this.count(types, 'types', 'pd-relation pd-relation-count')}
            </p>
        );
    }

    members(relations: Relation[], model: Model): ReactNode {
        if (relations.length === 0) return null;
        const shown = this.shown(relations, 'members');
        return (
            <div className="pd-composition">
                <span className="pd-term">
                    has
                </span>
                <div className="pd-composition-rows">
                    {shown.map(relation => (
                        <span
                            key={`${relation.term} ${relation.object.id}`}
                            className="pd-composition-row"
                            {...this.attributes(model.name(relation.object))}
                        >
                            <span className="pd-composition-term">
                                {relation.term === 'has many' ? 'many' : 'one'}
                            </span>
                            <span className="pd-composition-object">
                                {model.name(relation.object)}
                            </span>
                            <span className="pd-composition-member">
                                {relation.members[0] ?? ''}
                            </span>
                        </span>
                    ))}
                    {this.count(relations, 'members', 'pd-composition-count')}
                </div>
            </div>
        );
    }

    subclasses(relations: Relation[], model: Model): ReactNode {
        if (relations.length === 0) return null;
        const shown = this.shown(relations, 'subclasses');
        return (
            <div className="pd-composition pd-subclasses">
                <span className="pd-term">
                    subclasses
                </span>
                <div className="pd-subclass-names">
                    {shown.map((relation, index) => (
                        <Fragment key={relation.object.id}>
                            {index === 0 ? null : (
                                <span className="pd-subclass-separator">
                                    ·
                                </span>
                            )}
                            <span
                                className="pd-subclass"
                                {...this.attributes(model.name(relation.object))}
                            >
                                {model.name(relation.object)}
                            </span>
                        </Fragment>
                    ))}
                    {this.count(relations, 'subclasses', 'pd-composition-count pd-subclass-count')}
                </div>
            </div>
        );
    }

    references(name: string, address: string | undefined): ReactNode {
        const diagram = this.$diagram;
        const figure = chapterDiagrams(diagram?.chapter).find(each => each !== diagram && each.$name === name);
        if (figure === undefined && address === undefined) return null;
        return (
            <p className="pd-definition-references">
                {figure === undefined ? null : (
                    <a
                        className="pd-definition-reference"
                        href={`#${figure.address}`}
                    >
                        {`Figure ${figure.number}`}
                        <span className="pd-term">
                            {name}
                        </span>
                    </a>
                )}
                {address === undefined ? null : (
                    <a
                        className="pd-definition-reference"
                        href={address}
                    >
                        {name}
                        <span className="pd-term">
                            Reference Manual
                        </span>
                    </a>
                )}
            </p>
        );
    }

    protected shown(relations: Relation[], list: string): Relation[] {
        const abstraction = this.$abstraction;
        const diagram = this.$diagram;
        if (abstraction === undefined || diagram === undefined || relations.length <= 4) return relations;
        const first = 3 * (diagram.shown(list) % Math.ceil(relations.length / 3));
        return relations.slice(first, first + 3);
    }

    protected count(relations: Relation[], list: string, name: string): ReactNode {
        const diagram = this.$diagram;
        const shown = this.shown(relations, list);
        if (shown.length === relations.length || diagram === undefined) return null;
        const rest = relations.length - relations.indexOf(shown[0]) - shown.length;
        return (
            <span
                className={name}
                role="button"
                tabIndex={0}
                onClick={() => diagram.show(list)}
                onKeyDown={event => event.key === 'Enter' || event.key === ' ' ? diagram.show(list) : undefined}
            >
                {countText(rest, 3)}
            </span>
        );
    }

    attributes(name: string): HTMLAttributes<HTMLElement> {
        const abstraction = this.$abstraction;
        const diagram = this.$diagram;
        if (abstraction === undefined || diagram === undefined) return {};
        return {
            role: 'button',
            tabIndex: 0,
            onClick: event => abstraction.press(event, name, diagram),
            onKeyDown: event => abstraction.key(event, diagram, name),
        };
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-definition');
    }
}

export const CodeAbstraction = $($CodeAbstraction);
export const Definition = $($Definition);

const definition = Definition;
