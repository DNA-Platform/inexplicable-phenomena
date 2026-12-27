var g=Object.defineProperty;var i=(f,b)=>g(f,"name",{value:b,configurable:!0});import{jsxs as t,jsx as e}from"react/jsx-runtime";import{$}from"@dna-platform/chemistry";import{$ as x}from"./2.4-on-manuals~code-Bq0-vWQz.js";import{Title as s,Author as k,Subject as v,Section as m,Paragraph as n,Content as h,Parenthetical as C,Word as p,Part as o,Means as l,Append as a,Code as d}from"@dna-platform/public";import{C as r,a as T,T as w,b as A,c as L,F as y,P as u}from"./1.1-on-contents~code-CjqTBUVh.js";import{c as P}from"./.synopsis-Cc2PxD8B.js";import{C as c}from"./2.3.4-on-code-abstractions~code-9nFkvY3e.js";import"styled-components";import"highlight.js";import"react";const I=i(()=>t(r,{children:[e(T,{}),t(s,{children:["[Inexplicably $Reactive](/inexplicable-phenomena/chemistry/)",e(w,{children:"Inexplicably"}),e(w,{children:"$Reactive"})]}),e(k,{children:"[Doug](/inexplicable-phenomena/public-identity/)"}),e(v,{children:"[Inexplicable Phenomena](/inexplicable-phenomena/public-library/)"}),e(A,{children:"The reactive framework the library is built on."})]}),"chapter$g"),B=i(()=>t(r,{children:[e(L,{}),e(s,{children:"[Table of Contents](/inexplicable-phenomena/chemistry/#table-of-contents)"}),t(m,{children:[e(y,{children:"[The Conventions](/inexplicable-phenomena/chemistry/#the-conventions)"}),e(n,{children:e(h,{children:"[A Chemical Is a Class, and a Page Writes Its Component](/inexplicable-phenomena/chemistry/#a-chemical-is-a-class-and-a-page-writes-its-component)"})}),e(n,{children:e(h,{children:"[The Spelling of a Field Says Who May Write It](/inexplicable-phenomena/chemistry/#the-spelling-of-a-field-says-who-may-write-it)"})}),e(n,{children:e(h,{children:"[A Press Assigns a Fresh Value](/inexplicable-phenomena/chemistry/#a-press-assigns-a-fresh-value)"})}),e(n,{children:e(h,{children:"[What Is Written Inside Arrives in a Constructor Named for the Class](/inexplicable-phenomena/chemistry/#what-is-written-inside-arrives-in-a-constructor-named-for-the-class)"})}),e(n,{children:e(h,{children:"[A Part Is Asked For in the Method That Draws It](/inexplicable-phenomena/chemistry/#a-part-is-asked-for-in-the-method-that-draws-it)"})}),e(n,{children:e(h,{children:"[A Stand-In Is Registered Once, Before Anything Draws](/inexplicable-phenomena/chemistry/#a-stand-in-is-registered-once-before-anything-draws)"})}),e(n,{children:e(h,{children:"[Work on the Page Waits for a Phase, Not a Hook](/inexplicable-phenomena/chemistry/#work-on-the-page-waits-for-a-phase-not-a-hook)"})}),e(n,{children:e(h,{children:"[State Shared Across a Page Is an Atom Made Once](/inexplicable-phenomena/chemistry/#state-shared-across-a-page-is-an-atom-made-once)"})}),e(n,{children:e(h,{children:"[A Theme Reaches Every Rule Through the Chemical That Provides It](/inexplicable-phenomena/chemistry/#a-theme-reaches-every-rule-through-the-chemical-that-provides-it)"})})]}),t(m,{children:[e(y,{children:"[The Gaps](/inexplicable-phenomena/chemistry/#the-gaps)"}),e(n,{children:e(h,{children:"[A Component Written Over Another Is Not Seen as a Change](/inexplicable-phenomena/chemistry/#a-component-written-over-another-is-not-seen-as-a-change)"})}),e(n,{children:e(h,{children:"[A Word a Chapter Writes Is Never Asked For](/inexplicable-phenomena/chemistry/#a-word-a-chapter-writes-is-never-asked-for)"})}),e(n,{children:e(h,{children:"[A Phase Asked in a Handler's Body Answers at Once](/inexplicable-phenomena/chemistry/#a-phase-asked-in-a-handlers-body-answers-at-once)"})}),e(n,{children:e(h,{children:"[An Atom Keeps Only Strings, Numbers, Booleans and Null](/inexplicable-phenomena/chemistry/#an-atom-keeps-only-strings-numbers-booleans-and-null)"})}),t(n,{children:[e(C,{}),e(p,{children:e(h,{children:"[Chemistry](/inexplicable-phenomena/chemistry/)"})}),e(p,{children:e(h,{children:"[Synopsis](/inexplicable-phenomena/chemistry/#synopsis)"})}),e(p,{children:e(h,{children:"[Table of Contents](/inexplicable-phenomena/chemistry/#table-of-contents)"})})]})]})]}),"chapter$f"),S=i(()=>t(r,{children:[e(u,{}),e(o,{children:"The Conventions"}),e(s,{children:"[The Conventions](/inexplicable-phenomena/chemistry/#the-conventions)"}),t(n,{children:["How $Chemistry is meant to be used, one convention a chapter, each drawn in characters and each reaching the place in the ",e(l,{children:"[manual](/inexplicable-phenomena/public-reference-manual/)"})," whose code shows it."]})]}),"chapter$e"),N=i(()=>t(r,{children:[e(o,{children:"The Conventions"}),e(s,{children:"[A Chemical Is a Class, and a Page Writes Its Component](/inexplicable-phenomena/chemistry/#a-chemical-is-a-class-and-a-page-writes-its-component)"}),e(c,{}),e(n,{children:"A chemical is a class whose fields are its state and whose view draws them, and a page writes the component made from it. $Lamp is the class, Lamp = $($Lamp) is the component, and each Lamp a page writes is a lamp of its own, made from the class by $Chemistry; no author constructs the instance that draws."}),t(n,{children:["In the manual, $Lamp is the class and ",e(l,{children:"[Lamp is what a page writes](/inexplicable-phenomena/public-reference-manual/#lamp-is-what-a-page-writes)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ $Lamp       │  class $Lamp extends $Chemical
  └─────────────┘    its fields are its state, and its view draws them

  ┌─────────────┐
  │ Lamp        │  export const Lamp = $($Lamp)
  └─────────────┘    what a page writes; each Lamp written is a lamp
                     of its own, made from the class
`})]}),"chapter$d"),W=i(()=>t(r,{children:[e(o,{children:"The Conventions"}),e(s,{children:"[The Spelling of a Field Says Who May Write It](/inexplicable-phenomena/chemistry/#the-spelling-of-a-field-says-who-may-write-it)"}),e(c,{}),e(n,{children:"A field's name says who may write it. $lit, with a dollar, is one the page may set, by writing lit; warmth is the chemical's own, and as live; _presses, with an underscore, is inert, and a write to it draws nothing. The name decides unless @inert() or @reactive() says otherwise."}),e(d,{identifier:"lamp",type:".tsx"}),e(n,{children:"Only a property the instance holds is watched, so a field is declared with a value. Declared with ?: alone it is not there in this library's compilation, and a write to it never draws."}),t(n,{children:["In the manual, the dollar sign ",e(l,{children:"[marks who may write](/inexplicable-phenomena/public-reference-manual/#marks-who-may-write)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ $Lamp       │  $lit = false      the page may write it, as lit
  └─────────────┘  warmth = 0        its own, and as live
                   _presses = 0      inert: a write draws nothing

    $shut: boolean | undefined = undefined    held, so watched
    $shut?: boolean                           never held, never watched
`}),e(a,{identifier:"lamp",type:".tsx",children:`import { $, $Chemical } from '@dna-platform/chemistry';

export class $Lamp extends $Chemical {
    $lit = false;
    warmth = 0;
    _presses = 0;
    $shade: string | undefined = undefined;

    press() {
        this._presses++;
        this.warmth = this.$lit ? 0 : 1;
        this.$lit = !this.$lit;
    }

    view() {
        return (
            <button onClick={this.press}>
                {this.$lit ? 'lit' : 'dark'}
            </button>
        );
    }
}

export const Lamp = $($Lamp);
`})]}),"chapter$c"),D=i(()=>t(r,{children:[e(o,{children:"The Conventions"}),e(s,{children:"[A Press Assigns a Fresh Value](/inexplicable-phenomena/chemistry/#a-press-assigns-a-fresh-value)"}),e(c,{}),e(n,{children:"A press is a method of the chemical, handed to onClick itself or through an arrow, that writes a fresh value to the field holding the state, never changing the old value in place."}),e(d,{identifier:"switchboard",type:".tsx"}),e(n,{children:"$Chemistry binds every method with a reactive name, hears a write and compares it by value, so an equal value draws nothing, and it draws all one press wrote once, when the press returns."}),t(n,{children:["The manual's Switch is ",e(l,{children:"[a word a reader presses](/inexplicable-phenomena/public-reference-manual/#a-word-a-reader-presses)"}),", and its press writes its Book's annotations as a new list."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Switch      │  press()
  └─────────────┘    book.$is = [chosen, ...annotations]

    a new list, never the old one changed in place; a value equal
    to the last draws nothing, and all one press writes is drawn
    once, when it returns
`}),e(a,{identifier:"switchboard",type:".tsx",children:`import { $, $Chemical } from '@dna-platform/chemistry';

export class $Switchboard extends $Chemical {
    $lamps = ['hall', 'stair', 'study'];
    $lit: string[] = [];

    press(lamp: string) {
        this.$lit = this.$lit.includes(lamp)
            ? this.$lit.filter(one => one !== lamp)
            : [...this.$lit, lamp];
    }

    view() {
        return (
            <div>
                {this.$lamps.map(lamp => (
                    <button
                        key={lamp}
                        aria-pressed={this.$lit.includes(lamp)}
                        onClick={() => this.press(lamp)}
                    >
                        {lamp}
                    </button>
                ))}
            </div>
        );
    }
}

export const Switchboard = $($Switchboard);
`})]}),"chapter$b"),O=i(()=>t(r,{children:[e(o,{children:"The Conventions"}),e(s,{children:"[What Is Written Inside Arrives in a Constructor Named for the Class](/inexplicable-phenomena/chemistry/#what-is-written-inside-arrives-in-a-constructor-named-for-the-class)"}),e(c,{}),e(n,{children:"What is written inside a chemical arrives in its bond constructor, a method named for its class, as the instances they are."}),e(d,{identifier:"chandelier",type:".tsx"}),e(n,{children:"In a subclass the bond constructor calls its parent's by name first, and $Chemistry raises if one on the chain was not called. Then it sets what the instance must own, since a value written beside a field is made once, and an object made there would be shared by every instance."}),t(n,{children:["In the manual, the lamps written inside a chandelier ",e(l,{children:"[arrive in a constructor named for its class](/inexplicable-phenomena/public-reference-manual/#arrive-in-a-constructor-named-for-its-class)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ $Chandelier │  $Chandelier(...lamps)
  └──────┬──────┘    this.lamps = lamps
         │ ◆ has many
  ┌──────┴──────┐
  │ $Lamp       │  written inside it, arriving as lamps
  └─────────────┘

    in a subclass, the parent's first: super.$Book(...chemicals)
    a value written beside a field is made once, and shared by all
`}),e(a,{identifier:"chandelier",type:".tsx",children:`import { $, $Chemical } from '@dna-platform/chemistry';
import { $Lamp, Lamp } from './1.2-the-spelling-of-a-field-says-who-may-write-it~lamp.tsx';

export class $Chandelier extends $Chemical {
    lamps!: $Lamp[];

    $Chandelier(...lamps: $Lamp[]) {
        this.lamps = lamps;
    }
}

export class $Candelabra extends $Chandelier {
    lit!: Set<$Lamp>;

    $Candelabra(...lamps: $Lamp[]) {
        this.$Chandelier(...lamps);
        this.lit = new Set(lamps.filter(lamp => lamp.$lit));
    }
}

export const Chandelier = $($Chandelier);
export const Candelabra = $($Candelabra);

export const hall = (
    <Candelabra>
        <Lamp lit />
        <Lamp />
    </Candelabra>
);
`})]}),"chapter$a"),F=i(()=>t(r,{children:[e(o,{children:"The Conventions"}),e(s,{children:"[A Part Is Asked For in the Method That Draws It](/inexplicable-phenomena/chemistry/#a-part-is-asked-for-in-the-method-that-draws-it)"}),e(c,{}),e(n,{children:"A view asks $ for each part in the method that draws it. $ answers from what is registered for the asking chemical and then for each chemical holding it, so an ask made at the top of a module, where nothing is asking, gets the bare component."}),e(d,{identifier:"pendant",type:".tsx"}),e(n,{children:"A chemical already held is drawn as $(chemical), the same instance, its bond constructor not run again."}),t(n,{children:["The manual's ",e(l,{children:"[Book renders its Running Head itself](/inexplicable-phenomena/public-reference-manual/#a-book-renders-its-running-head-itself)"}),", asking for it as it renders."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Book        │  write()
  └─────────────┘    const RunningHead = $(runningHead)

                   pages()
                     const Chemical = $(chemical)

    asked as it draws, so what stands in for a running head here,
    or in what holds the Book, is what draws; a chapter it holds
    is drawn as itself, and not made again
`}),e(a,{identifier:"pendant",type:".tsx",children:`import { $, $Chemical, children } from '@dna-platform/chemistry';
import { $Lamp } from './1.2-the-spelling-of-a-field-says-who-may-write-it~lamp.tsx';

export class $Canopy extends $Chemical {
    view() {
        return (
            <div>
                {this[children]}
            </div>
        );
    }
}

const canopy = $($Canopy);

export class $Pendant extends $Chemical {
    lamps!: $Lamp[];

    $Pendant(...lamps: $Lamp[]) {
        this.lamps = lamps;
    }

    view() {
        const Canopy = $(canopy);
        return (
            <Canopy>
                {this.lamps.map((lamp, index) => {
                    const Lamp = $(lamp);
                    return (
                        <Lamp key={index} />
                    );
                })}
            </Canopy>
        );
    }
}

export const Pendant = $($Pendant);
`})]}),"chapter$9"),R=i(()=>t(r,{children:[e(o,{children:"The Conventions"}),e(s,{children:"[A Stand-In Is Registered Once, Before Anything Draws](/inexplicable-phenomena/chemistry/#a-stand-in-is-registered-once-before-anything-draws)"}),e(c,{}),e(n,{children:"One line at the top of a module says what stands in for a part in a place: $(Book, PublicTheme)(Theme) reads, for a Book, a Public Theme is the library's Theme. The base Book asks for its theme as it defines itself, so every Book gets the library's."}),e(d,{identifier:"candle",type:".tsx"}),e(n,{children:"A registration is configuration, refused while anything draws. A subclass inherits what was registered for its base unless it registers its own, as a Design registers the Design Theme."}),t(n,{children:["The manual calls it ",e(l,{children:"[what stands for a thing in a place](/inexplicable-phenomena/public-reference-manual/#what-stands-for-a-thing-in-a-place)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Book        │  $(Book, PublicTheme)(Theme)
  └──────┬──────┘    for a Book, a Public Theme is the library's Theme
         △ is a
  ┌──────┴──────┐
  │ Design      │  $(Design, PublicTheme)(DesignTheme)
  └─────────────┘    its own, in place of the one it would inherit

    one line at the top of a module, before anything draws
`}),e(a,{identifier:"candle",type:".tsx",children:`import { $ } from '@dna-platform/chemistry';
import { $Lamp, Lamp } from './1.2-the-spelling-of-a-field-says-who-may-write-it~lamp.tsx';
import { Chandelier } from './1.4-what-is-written-inside-arrives-in-a-constructor-named-for-the-class~chandelier.tsx';

export class $Candle extends $Lamp {
    override view() {
        return (
            <button onClick={this.press}>
                {this.$lit ? 'burning' : 'snuffed'}
            </button>
        );
    }
}

export const Candle = $($Candle);

$(Chandelier, Lamp)(Candle);
`})]}),"chapter$8"),G=i(()=>t(r,{children:[e(o,{children:"The Conventions"}),e(s,{children:"[Work on the Page Waits for a Phase, Not a Hook](/inexplicable-phenomena/chemistry/#work-on-the-page-waits-for-a-phase-not-a-hook)"}),e(c,{}),e(n,{children:"A chemical that needs the page chains its work on this[next]('mount') in its bond constructor, and takes it down when this[next]('unmount') resolves. Each phase is a promise its own component keeps, and one already passed answers at once, so the work needs no hook."}),e(d,{identifier:"night-light",type:".tsx"}),e(n,{children:"The bond constructor stays synchronous. An await would make it asynchronous: its chain would go unchecked, and the chemical would be drawn again when the promise settled."}),t(n,{children:["The manual's Book hears its reader's keys and presses ",e(l,{children:"[once it is on the page](/inexplicable-phenomena/public-reference-manual/#once-it-is-on-the-page)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Book        │  $Book(...chemicals)
  └─────────────┘    void this[next]('mount').then(() => this.listen())

                   listen()
                     addEventListener('keydown', key)
                     void this[next]('unmount').then(() => {
                         removeEventListener('keydown', key)
                     })

    no hook and no await: the bond constructor stays synchronous;
    the keys are heard once the Book is on the page, and let go
    when it leaves
`}),e(a,{identifier:"night-light",type:".tsx",children:`import { $, $Chemical, next } from '@dna-platform/chemistry';

export class $NightLight extends $Chemical {
    $lit = false;

    $NightLight() {
        void this[next]('mount').then(() => this.listen());
    }

    listen() {
        const key = (event: KeyboardEvent) => {
            if (event.key === 'l') this.$lit = !this.$lit;
        };
        addEventListener('keydown', key);
        void this[next]('unmount').then(() => {
            removeEventListener('keydown', key);
        });
    }

    view() {
        return (
            <span>
                {this.$lit ? 'lit' : 'dark'}
            </span>
        );
    }
}

export const NightLight = $($NightLight);
`})]}),"chapter$7"),_=i(()=>t(r,{children:[e(o,{children:"The Conventions"}),e(s,{children:"[State Shared Across a Page Is an Atom Made Once](/inexplicable-phenomena/chemistry/#state-shared-across-a-page-is-an-atom-made-once)"}),e(c,{}),e(n,{children:"State a page shares is an atom: a subclass of $Atom constructed once in its module, as journey = new $Journey(). Every construction answers its class's one instance, kept in the browser under the class's name."}),e(d,{identifier:"lights",type:".tsx"}),e(n,{children:"Any chemical reads it with no subscription written, and a chemical that read it while drawing is drawn again when it changes, through its methods or by a write to a field."}),t(n,{children:["The manual's Journey is ",e(l,{children:"[kept in the browser](/inexplicable-phenomena/public-reference-manual/#kept-in-the-browser)"}),", and every Book reads it."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Journey     │  export const journey = new $Journey()
  └─────────────┘    one, made in its module, kept in the browser

  ┌─────────────┐
  │ Book        │  journey.arrive(this.$bookmark)   through its methods
  └─────────────┘  journey.opening = ''              or a write to a field

    a chemical that read it while drawing is drawn again when it changes
`}),e(a,{identifier:"lights",type:".tsx",children:`import { $, $Atom, $Chemical } from '@dna-platform/chemistry';

export class $Lights extends $Atom {
    lit = 0;

    switchOn() {
        this.lit++;
    }
}

export const lights = new $Lights();

export class $Lamp extends $Chemical {
    view() {
        return (
            <button onClick={() => lights.switchOn()}>
                {lights.lit} lit in the house
            </button>
        );
    }
}

export const Lamp = $($Lamp);
`})]}),"chapter$6"),E=i(()=>t(r,{children:[e(o,{children:"The Conventions"}),e(s,{children:"[A Theme Reaches Every Rule Through the Chemical That Provides It](/inexplicable-phenomena/chemistry/#a-theme-reaches-every-rule-through-the-chemical-that-provides-it)"}),e(c,{}),e(n,{children:"A theme is a class whose fields are its values. A chemical whose theme differs from the one it was handed provides its own to everything it draws, and each styled rule reads a value through it, as theme.ink."}),e(d,{identifier:"night-theme",type:".tsx"}),e(n,{children:"A field written on the theme repaints every rule that read it."}),t(n,{children:["In the manual, a Book that needs a look of its own ",e(l,{children:"[has a Theme of its own](/inexplicable-phenomena/public-reference-manual/#has-a-theme-of-its-own)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Book        │  provides its Theme to everything it draws
  └──────┬──────┘
         │ ◆ has one
  ┌──────┴──────┐
  │ Theme       │  ink   paper   link   pencilGrey   ...
  └─────────────┘    a class whose fields are its values

    each rule reads a value through it:  \${({ theme }) => theme.ink}
    and a field written repaints every rule that read it
`}),e(a,{identifier:"night-theme",type:".tsx",children:`import { $, $Chemical, selection } from '@dna-platform/chemistry';
import { $Theme } from '../reference/3.2-on-themes~code.tsx';

export class $NightTheme extends $Theme {
    override ink = '#e8eef2';

    dim() {
        this.ink = '#9aa7b0';
    }
}

const Glow = selection.span\`
    color: \${({ theme }) => theme.ink};
\`;

export class $Lamp extends $Chemical {
    $lit = false;

    view() {
        return (
            <Glow>
                {this.$lit ? 'lit' : 'dark'}
            </Glow>
        );
    }
}

export const NightTheme = $($NightTheme);
export const Lamp = $($Lamp);

export const study = (
    <NightTheme>
        <Lamp lit />
    </NightTheme>
);
`})]}),"chapter$5"),H=i(()=>t(r,{children:[e(u,{}),e(o,{children:"The Gaps"}),e(s,{children:"[The Gaps](/inexplicable-phenomena/chemistry/#the-gaps)"}),e(n,{children:"Where $Chemistry cannot yet do what the library needs, and what the library does in its place, each a pitch to $Chemistry."})]}),"chapter$4"),j=i(()=>t(r,{children:[e(o,{children:"The Gaps"}),e(s,{children:"[A Component Written Over Another Is Not Seen as a Change](/inexplicable-phenomena/chemistry/#a-component-written-over-another-is-not-seen-as-a-change)"}),e(c,{}),e(n,{children:"$Chemistry compares functions by their source, and every component it makes is the same arrow, so a component written over another is not a change: an accessor takes the new value and draws nothing, and a plain field keeps the old."}),t(n,{children:["The manual's Design shows its devices ",e(l,{children:"[one at a time](/inexplicable-phenomena/public-reference-manual/#one-at-a-time)"}),", and to change one it writes its Book's annotations twice, first without the devices and then with the one chosen. Whether $Chemistry should see the change is a pitch still open."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Design      │  ‹Phone Device›  written over by  ‹Tablet Device›
  └─────────────┘    the same arrow to $Chemistry, so no change is seen

                   show(device)
                     this.$is = others
                     this.$is = [device, ...others]
`})]}),"chapter$3"),M=i(()=>t(r,{children:[e(o,{children:"The Gaps"}),e(s,{children:"[A Word a Chapter Writes Is Never Asked For](/inexplicable-phenomena/chemistry/#a-word-a-chapter-writes-is-never-asked-for)"}),e(c,{}),e(n,{children:"A registration answers only an ask, and a word a chapter writes is made from the chapter's children before any code asks for it, so no registration reaches it."}),e(d,{identifier:"chapters",type:".tsx"}),e(n,{children:"So the library subclasses the package's class once and exports it under the framework's name, Chapter = $($Chapter), and every chapter imports it from the library's code. Asking there is a pitch, parked."}),t(n,{children:["In the manual, Book and Chapter are ",e(l,{children:"[subclassed once, at the base](/inexplicable-phenomena/public-reference-manual/#subclassed-once-at-the-base)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Chapter     │  the package's: no registration reaches it
  └──────┬──────┘  when a chapter writes it
         △ is a
  ┌──────┴──────┐
  │ Chapter     │  the library's: export const Chapter = $($Chapter)
  └─────────────┘    imported by every chapter from the library's code
`}),e(a,{identifier:"chapters",type:".tsx",children:`import { $ } from '@dna-platform/chemistry';
import { Chapter as PublicChapter, Paragraph, Title } from '@dna-platform/public';
import { Book } from '../reference/2-on-books~code.tsx';
import { Chapter } from '../reference/1-on-chapters~code.tsx';

$(Book, PublicChapter)(Chapter);

export const unreached = (
    <PublicChapter>
        <Title>[[ Unreached ]]</Title>
        <Paragraph>The package's Chapter, made before anything asks.</Paragraph>
    </PublicChapter>
);

export const reached = (
    <Chapter>
        <Title>[[ Reached ]]</Title>
        <Paragraph>The library's Chapter, written by its own name.</Paragraph>
    </Chapter>
);
`})]}),"chapter$2"),J=i(()=>t(r,{children:[e(o,{children:"The Gaps"}),e(s,{children:"[A Phase Asked in a Handler's Body Answers at Once](/inexplicable-phenomena/chemistry/#a-phase-asked-in-a-handlers-body-answers-at-once)"}),e(c,{}),e(n,{children:"What a handler writes is drawn only after the handler returns, and this[next] answers the asking chemical's own phase, so this[next]('layout') asked in the handler's body answers at once, before the draw its write causes."}),e(d,{identifier:"drawer",type:".tsx"}),e(n,{children:"Asked after one yield it answers after the draw, provided the write reacted the chemical that asks."}),t(n,{children:["The manual's Tab, ",e(l,{children:"[a Switch in a family](/inexplicable-phenomena/public-reference-manual/#a-switch-in-a-family)"}),", keeps its listing's bar in view after a press by waiting two frames and then finding the bar by its class."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Tab         │  press()
  └─────────────┘    book.$is = [own, ...annotations]
                     requestAnimationFrame(() =>
                         requestAnimationFrame(() => this.follow()))

    this[next]('layout') asked in the press answers at once, before
    the draw; asked after one yield, it answers after it
`}),e(a,{identifier:"drawer",type:".tsx",children:`import { $, $Chemical, next } from '@dna-platform/chemistry';

export class $Drawer extends $Chemical {
    $open = false;
    _element: HTMLElement | null = null;
    _before = 0;
    _after = 0;

    get height(): number {
        return this._element?.offsetHeight ?? 0;
    }

    async press() {
        this.$open = !this.$open;
        await this[next]('layout');
        this._before = this.height;
        await this[next]('layout');
        this._after = this.height;
    }

    view() {
        return (
            <div ref={element => { this._element = element; }}>
                <button onClick={this.press}>
                    {this.$open ? 'close' : 'open'}
                </button>
                {this.$open ? <p>the drawer's contents</p> : null}
            </div>
        );
    }
}

export const Drawer = $($Drawer);
`})]}),"chapter$1"),q=i(()=>t(r,{children:[e(o,{children:"The Gaps"}),e(s,{children:"[An Atom Keeps Only Strings, Numbers, Booleans and Null](/inexplicable-phenomena/chemistry/#an-atom-keeps-only-strings-numbers-booleans-and-null)"}),e(c,{}),e(n,{children:"An atom keeps a field in the browser only while it holds a string, a number, a boolean or null, and a field holding anything else is let go without a word. A way to keep anything else is a design still owed."}),t(n,{children:["So the manual's notes are one JSON string read again in a getter, kept by ",e(l,{children:"[the Notes atom](/inexplicable-phenomena/public-reference-manual/#the-notes-atom)"}),", and a journey's path is its places, one to a line."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Notes       │  notes = ''      every note, in one JSON string
  └─────────────┘    get all()     JSON.parse(this.notes || '{}')

  ┌─────────────┐
  │ Journey     │  path = ''       its places, one to a line
  └─────────────┘    get places()  this.path.split('\\n')

    a string, a number, a boolean or null is kept;
    anything else is let go without a word
`})]}),"chapter"),K=$(x),ie=i(()=>t(K,{children:[I(),P(),B(),S(),N(),W(),D(),O(),F(),R(),G(),_(),E(),H(),j(),M(),J(),q()]}),"book");export{ie as book};
