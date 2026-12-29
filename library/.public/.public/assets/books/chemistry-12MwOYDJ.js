var $=Object.defineProperty;var i=(b,w)=>$(b,"name",{value:w,configurable:!0});import{jsxs as t,jsx as e}from"react/jsx-runtime";import{$ as g}from"@dna-platform/chemistry";import{$ as x}from"./2.4-on-manuals~code-9RyT-qUz.js";import{Title as r,Author as v,Subject as C,Section as m,Paragraph as n,Content as h,Parenthetical as k,Word as p,Part as o,Means as l,Append as a,Code as d}from"@dna-platform/public";import{C as s,a as T,T as u,b as A,c as L,F as f,P as y}from"./1.1-on-contents~code--kjYFygH.js";import{c as I}from"./.synopsis-DZIVA1vB.js";import{C as c}from"./2.3.4-on-code-abstractions~code-ibVorudG.js";import"styled-components";import"highlight.js";import"react";const P=i(()=>t(s,{children:[e(T,{}),t(r,{children:["[Inexplicably $Reactive](/inexplicable-phenomena/chemistry/)",e(u,{children:"Inexplicably"}),e(u,{children:"$Reactive"})]}),e(v,{children:"[Doug](/inexplicable-phenomena/public-identity/)"}),e(C,{children:"[Inexplicable Phenomena](/inexplicable-phenomena/public-library/)"}),e(A,{children:"The reactive framework the library is built on."})]}),"chapter$g"),B=i(()=>t(s,{children:[e(L,{}),e(r,{children:"[Table of Contents](/inexplicable-phenomena/chemistry/#table-of-contents)"}),t(m,{children:[e(f,{children:"[The Conventions](/inexplicable-phenomena/chemistry/#the-conventions)"}),e(n,{children:e(h,{children:"[A Chemical Is a Class, and a Page Writes Its Component](/inexplicable-phenomena/chemistry/#a-chemical-is-a-class-and-a-page-writes-its-component)"})}),e(n,{children:e(h,{children:"[The Spelling of a Field Says Who May Write It](/inexplicable-phenomena/chemistry/#the-spelling-of-a-field-says-who-may-write-it)"})}),e(n,{children:e(h,{children:"[A Press Assigns a Fresh Value](/inexplicable-phenomena/chemistry/#a-press-assigns-a-fresh-value)"})}),e(n,{children:e(h,{children:"[What Is Written Inside Arrives in a Constructor Named for the Class](/inexplicable-phenomena/chemistry/#what-is-written-inside-arrives-in-a-constructor-named-for-the-class)"})}),e(n,{children:e(h,{children:"[A Part Is Asked For in the Method That Draws It](/inexplicable-phenomena/chemistry/#a-part-is-asked-for-in-the-method-that-draws-it)"})}),e(n,{children:e(h,{children:"[A Stand-In Is Registered Once, Before Anything Draws](/inexplicable-phenomena/chemistry/#a-stand-in-is-registered-once-before-anything-draws)"})}),e(n,{children:e(h,{children:"[Work on the Page Waits for a Phase, Not a Hook](/inexplicable-phenomena/chemistry/#work-on-the-page-waits-for-a-phase-not-a-hook)"})}),e(n,{children:e(h,{children:"[State Shared Across a Page Is an Atom Made Once](/inexplicable-phenomena/chemistry/#state-shared-across-a-page-is-an-atom-made-once)"})}),e(n,{children:e(h,{children:"[A Theme Reaches Every Rule Through the Chemical That Provides It](/inexplicable-phenomena/chemistry/#a-theme-reaches-every-rule-through-the-chemical-that-provides-it)"})})]}),t(m,{children:[e(f,{children:"[The Gaps](/inexplicable-phenomena/chemistry/#the-gaps)"}),e(n,{children:e(h,{children:"[A Component Written Over Another Is Not Seen as a Change](/inexplicable-phenomena/chemistry/#a-component-written-over-another-is-not-seen-as-a-change)"})}),e(n,{children:e(h,{children:"[A Word a Chapter Writes Is Never Asked For](/inexplicable-phenomena/chemistry/#a-word-a-chapter-writes-is-never-asked-for)"})}),e(n,{children:e(h,{children:"[A Phase Asked in a Handler's Body Answers at Once](/inexplicable-phenomena/chemistry/#a-phase-asked-in-a-handlers-body-answers-at-once)"})}),e(n,{children:e(h,{children:"[An Atom Keeps Only Strings, Numbers, Booleans and Null](/inexplicable-phenomena/chemistry/#an-atom-keeps-only-strings-numbers-booleans-and-null)"})}),t(n,{children:[e(k,{}),e(p,{children:e(h,{children:"[Chemistry](/inexplicable-phenomena/chemistry/)"})}),e(p,{children:e(h,{children:"[Synopsis](/inexplicable-phenomena/chemistry/#synopsis)"})}),e(p,{children:e(h,{children:"[Table of Contents](/inexplicable-phenomena/chemistry/#table-of-contents)"})})]})]})]}),"chapter$f"),S=i(()=>t(s,{children:[e(y,{}),e(o,{children:"The Conventions"}),e(r,{children:"[The Conventions](/inexplicable-phenomena/chemistry/#the-conventions)"}),t(n,{children:["This part lists the conventions for using $Chemistry. Each chapter states one convention, illustrates it with a text diagram, and links to the place in the ",e(l,{children:"[manual](/inexplicable-phenomena/public-reference-manual/)"})," whose code is an example of it."]})]}),"chapter$e"),N=i(()=>t(s,{children:[e(o,{children:"The Conventions"}),e(r,{children:"[A Chemical Is a Class, and a Page Writes Its Component](/inexplicable-phenomena/chemistry/#a-chemical-is-a-class-and-a-page-writes-its-component)"}),e(c,{}),e(n,{children:"A chemical is a class whose fields are its state and whose view renders that state. A page uses the component that $Chemistry creates from the class. $Lamp is the class, and Lamp = $($Lamp) is the component. Each Lamp element in a page is a separate instance, which $Chemistry constructs from the class. Application code never constructs the instance that renders."}),t(n,{children:["In the manual, $Lamp is the class and ",e(l,{children:"[Lamp is the component that a page uses](/inexplicable-phenomena/public-reference-manual/#lamp-is-the-component-that-a-page-uses)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ $Lamp       │  class $Lamp extends $Chemical
  └─────────────┘    its fields are its state; its view renders them

  ┌─────────────┐
  │ Lamp        │  export const Lamp = $($Lamp)
  └─────────────┘    the component a page uses; each Lamp element is
                     a separate instance of the class
`})]}),"chapter$d"),W=i(()=>t(s,{children:[e(o,{children:"The Conventions"}),e(r,{children:"[The Spelling of a Field Says Who May Write It](/inexplicable-phenomena/chemistry/#the-spelling-of-a-field-says-who-may-write-it)"}),e(c,{}),e(n,{children:"The name of a field determines which code can write to it. A page can set $lit, which starts with a dollar sign, through the prop lit. The field warmth is private to the chemical and is also reactive. The field _presses, which starts with an underscore, is inert, and a write to it renders nothing. The @inert() and @reactive() decorators override this naming rule."}),e(d,{identifier:"lamp",type:".tsx"}),e(n,{children:"$Chemistry watches only the properties that exist on the instance, so a field must be declared with a value. A field declared only with ?: does not exist on the instance under the compiler settings of this library, and a write to it never renders."}),t(n,{children:["In the manual, the dollar sign ",e(l,{children:"[marks who may write](/inexplicable-phenomena/public-reference-manual/#marks-who-may-write)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ $Lamp       │  $lit = false      a page can set it, as lit
  └─────────────┘  warmth = 0        private, and also reactive
                   _presses = 0      inert: a write renders nothing

    $shut: boolean | undefined = undefined    on the instance: watched
    $shut?: boolean                           not on it: not watched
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
`})]}),"chapter$c"),D=i(()=>t(s,{children:[e(o,{children:"The Conventions"}),e(r,{children:"[A Press Assigns a Fresh Value](/inexplicable-phenomena/chemistry/#a-press-assigns-a-fresh-value)"}),e(c,{}),e(n,{children:"A click handler is a method of the chemical, passed to onClick directly or through an arrow function. It assigns a new value to the field that stores the state, and it never mutates the old value in place."}),e(d,{identifier:"switchboard",type:".tsx"}),e(n,{children:"$Chemistry binds every method that has a reactive name. It detects each write and compares the new value with the old value, so a write of an equal value renders nothing. It renders all the writes of one handler together, once, when the handler returns."}),t(n,{children:["The Switch of the manual is ",e(l,{children:"[a word shown as a button](/inexplicable-phenomena/public-reference-manual/#a-word-shown-as-a-button)"}),", and its click handler assigns a new list to the annotations of its Book."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Switch      │  press()
  └─────────────┘    book.$is = [chosen, ...annotations]

    a new list, never the old list mutated in place; a value
    equal to the previous value renders nothing, and all the
    writes of one press() render once, when it returns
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
`})]}),"chapter$b"),O=i(()=>t(s,{children:[e(o,{children:"The Conventions"}),e(r,{children:"[What Is Written Inside Arrives in a Constructor Named for the Class](/inexplicable-phenomena/chemistry/#what-is-written-inside-arrives-in-a-constructor-named-for-the-class)"}),e(c,{}),e(n,{children:"The children of a chemical are passed to its bond constructor, which is a method with the same name as the class. The bond constructor receives them as instances."}),e(d,{identifier:"chandelier",type:".tsx"}),e(n,{children:"In a subclass, the bond constructor first calls the bond constructor of its parent by name, and $Chemistry throws an error if any bond constructor in the chain was not called. The bond constructor then assigns the objects that each instance must own. A field initializer runs only once, so an object created in a field initializer would be shared by every instance."}),t(n,{children:["In the manual, the lamps inside a chandelier ",e(l,{children:"[arrive in a constructor named for its class](/inexplicable-phenomena/public-reference-manual/#arrive-in-a-constructor-named-for-its-class)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ $Chandelier │  $Chandelier(...lamps)
  └──────┬──────┘    this.lamps = lamps
         │ ◆ has many
  ┌──────┴──────┐
  │ $Lamp       │  children of the chandelier, received as lamps
  └─────────────┘

    in a subclass, the parent's first: super.$Book(...chemicals)
    a field initializer runs once, and its value is shared by all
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
`})]}),"chapter$a"),R=i(()=>t(s,{children:[e(o,{children:"The Conventions"}),e(r,{children:"[A Part Is Asked For in the Method That Draws It](/inexplicable-phenomena/chemistry/#a-part-is-asked-for-in-the-method-that-draws-it)"}),e(c,{}),e(n,{children:"A view calls $ for each part inside the method that renders the part. $ resolves the part from the registrations for the calling chemical, and then from the registrations for each chemical that contains it. A call to $ at the top level of a module has no calling chemical, so it returns the component with no registration applied."}),e(d,{identifier:"pendant",type:".tsx"}),e(n,{children:"A chemical instance that already exists is rendered with $(chemical). The call renders the same instance and does not run its bond constructor again."}),t(n,{children:["In the manual, a ",e(l,{children:"[Book renders its Running Head itself](/inexplicable-phenomena/public-reference-manual/#a-book-renders-its-running-head-itself)"}),", and it calls $ for the Running Head during the render."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Book        │  write()
  └─────────────┘    const RunningHead = $(runningHead)

                   pages()
                     const Chemical = $(chemical)

    called during the render, so the stand-in registered for a
    running head here, or in a chemical containing the Book,
    renders; a chapter in the Book renders as the same instance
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
`})]}),"chapter$9"),E=i(()=>t(s,{children:[e(o,{children:"The Conventions"}),e(r,{children:"[A Stand-In Is Registered Once, Before Anything Draws](/inexplicable-phenomena/chemistry/#a-stand-in-is-registered-once-before-anything-draws)"}),e(c,{}),e(n,{children:"A registration is one line at the top level of a module. It names the stand-in for a component within a class. $(Book, PublicTheme)(Theme) means: within a Book, a request for PublicTheme resolves to the Theme of the library. The base Book requests its theme when it is defined, so every Book gets the Theme of the library."}),e(d,{identifier:"candle",type:".tsx"}),e(n,{children:"A registration is configuration, and $Chemistry rejects a registration made during a render. A subclass inherits the registrations of its base class unless it makes its own, as Design registers the Design Theme."}),t(n,{children:["The manual describes a registration as ",e(l,{children:"[a stand-in for a component within a class](/inexplicable-phenomena/public-reference-manual/#a-stand-in-for-a-component-within-a-class)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Book        │  $(Book, PublicTheme)(Theme)
  └──────┬──────┘    within a Book, PublicTheme is the library's Theme
         △ is a
  ┌──────┴──────┐
  │ Design      │  $(Design, PublicTheme)(DesignTheme)
  └─────────────┘    its own registration, replacing the inherited one

    one line at the top level of a module, before any render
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
`})]}),"chapter$8"),F=i(()=>t(s,{children:[e(o,{children:"The Conventions"}),e(r,{children:"[Work on the Page Waits for a Phase, Not a Hook](/inexplicable-phenomena/chemistry/#work-on-the-page-waits-for-a-phase-not-a-hook)"}),e(c,{}),e(n,{children:"A chemical that must run code after it mounts chains that code on this[next]('mount') in its bond constructor, and cleans up when this[next]('unmount') resolves. Each phase is a promise that the component of the chemical resolves, and a phase that has already passed resolves immediately, so this code needs no hook."}),e(d,{identifier:"night-light",type:".tsx"}),e(n,{children:"The bond constructor must be synchronous. An await would make it asynchronous: $Chemistry could not check its chain of parent calls, and the chemical would render again when the promise settled."}),t(n,{children:["The Book of the manual listens for key presses and clicks ",e(l,{children:"[once it is on the page](/inexplicable-phenomena/public-reference-manual/#once-it-is-on-the-page)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Book        │  $Book(...chemicals)
  └─────────────┘    void this[next]('mount').then(() => this.listen())

                   listen()
                     addEventListener('keydown', key)
                     void this[next]('unmount').then(() => {
                         removeEventListener('keydown', key)
                     })

    no hook and no await: the bond constructor is synchronous;
    the listener is added once the Book is on the page, and removed
    when the Book unmounts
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
`})]}),"chapter$7"),G=i(()=>t(s,{children:[e(o,{children:"The Conventions"}),e(r,{children:"[State Shared Across a Page Is an Atom Made Once](/inexplicable-phenomena/chemistry/#state-shared-across-a-page-is-an-atom-made-once)"}),e(c,{}),e(n,{children:"State that is shared across a page is an atom: a subclass of $Atom that its module constructs once, as in journey = new $Journey(). Every call to the constructor returns the single instance of the class, and $Chemistry stores that instance in the browser under the name of the class."}),e(d,{identifier:"lights",type:".tsx"}),e(n,{children:"Any chemical can read an atom without an explicit subscription. A chemical that read the atom during a render renders again when the atom changes, whether a method of the atom or a direct write to a field makes the change."}),t(n,{children:["The Journey of the manual is ",e(l,{children:"[kept in the browser](/inexplicable-phenomena/public-reference-manual/#kept-in-the-browser)"}),", and every Book reads it."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Journey     │  export const journey = new $Journey()
  └─────────────┘    one instance, constructed once, stored in the browser

  ┌─────────────┐
  │ Book        │  journey.arrive(this.$bookmark)   through its methods
  └─────────────┘  journey.opening = ''              or a write to a field

    a chemical that read it during a render renders again when it changes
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
`})]}),"chapter$6"),_=i(()=>t(s,{children:[e(o,{children:"The Conventions"}),e(r,{children:"[A Theme Reaches Every Rule Through the Chemical That Provides It](/inexplicable-phenomena/chemistry/#a-theme-reaches-every-rule-through-the-chemical-that-provides-it)"}),e(c,{}),e(n,{children:"A theme is a class whose fields are its values. A chemical whose theme differs from the theme that it received provides its own theme to everything that it renders, and each styled rule reads a value from the theme, as in theme.ink."}),e(d,{identifier:"night-theme",type:".tsx"}),e(n,{children:"A write to a field of the theme updates every rule that read that field."}),t(n,{children:["In the manual, a Book that needs a different look ",e(l,{children:"[has a Theme of its own](/inexplicable-phenomena/public-reference-manual/#has-a-theme-of-its-own)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Book        │  provides its Theme to everything it renders
  └──────┬──────┘
         │ ◆ has one
  ┌──────┴──────┐
  │ Theme       │  ink   paper   link   pencilGrey   ...
  └─────────────┘    a class whose fields are its values

    each rule reads a value from it:     \${({ theme }) => theme.ink}
    and a write to a field updates every rule that read it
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
`})]}),"chapter$5"),j=i(()=>t(s,{children:[e(y,{}),e(o,{children:"The Gaps"}),e(r,{children:"[The Gaps](/inexplicable-phenomena/chemistry/#the-gaps)"}),e(n,{children:"This part lists the cases where $Chemistry cannot yet do what the library needs, and the workaround that the library uses in each case. Each gap is a proposal for a feature of $Chemistry."})]}),"chapter$4"),H=i(()=>t(s,{children:[e(o,{children:"The Gaps"}),e(r,{children:"[A Component Written Over Another Is Not Seen as a Change](/inexplicable-phenomena/chemistry/#a-component-written-over-another-is-not-seen-as-a-change)"}),e(c,{}),e(n,{children:"$Chemistry compares functions by their source code, and every component that it creates is the same arrow function. It therefore does not detect a change when one component is assigned over another: an accessor stores the new value and renders nothing, and a plain field keeps the old value."}),t(n,{children:["The Design of the manual shows its devices ",e(l,{children:"[one at a time](/inexplicable-phenomena/public-reference-manual/#one-at-a-time)"}),". To change the device, it assigns the annotations of its Book twice: first without any device, and then with the selected device. Whether $Chemistry should detect this change is an open proposal."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Design      │  ‹Phone Device›  replaced by      ‹Tablet Device›
  └─────────────┘    the same arrow to $Chemistry: no change detected

                   show(device)
                     this.$is = others
                     this.$is = [device, ...others]
`})]}),"chapter$3"),J=i(()=>t(s,{children:[e(o,{children:"The Gaps"}),e(r,{children:"[A Word a Chapter Writes Is Never Asked For](/inexplicable-phenomena/chemistry/#a-word-a-chapter-writes-is-never-asked-for)"}),e(c,{}),e(n,{children:"A registration applies only when code calls $. A component that a chapter file uses directly is created from the children of the chapter before any code calls $ for it, so no registration applies to it."}),e(d,{identifier:"chapters",type:".tsx"}),e(n,{children:"The library therefore subclasses the class of the package once and exports the subclass under the name that the framework uses, Chapter = $($Chapter), and every chapter imports it from the code of the library. Resolving such a component through $ is a proposal that is on hold."}),t(n,{children:["In the manual, Book and Chapter are ",e(l,{children:"[subclassed once, at the base](/inexplicable-phenomena/public-reference-manual/#subclassed-once-at-the-base)"}),"."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Chapter     │  the package's: no registration applies
  └──────┬──────┘  when a chapter file uses it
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
`})]}),"chapter$2"),M=i(()=>t(s,{children:[e(o,{children:"The Gaps"}),e(r,{children:"[A Phase Asked in a Handler's Body Answers at Once](/inexplicable-phenomena/chemistry/#a-phase-asked-in-a-handlers-body-answers-at-once)"}),e(c,{}),e(n,{children:"The writes of a handler render only after the handler returns, and this[next] resolves on the phase of the chemical that calls it. A call to this[next]('layout') in the body of a handler therefore resolves immediately, before the render that the write causes."}),e(d,{identifier:"drawer",type:".tsx"}),e(n,{children:"A call made after one yield resolves after the render, provided that the write caused the calling chemical to render."}),t(n,{children:["The Tab of the manual, ",e(l,{children:"[a Switch in a family](/inexplicable-phenomena/public-reference-manual/#a-switch-in-a-family)"}),", keeps the bar of its listing in view after a click. It waits two animation frames and then finds the bar by its class name."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Tab         │  press()
  └─────────────┘    book.$is = [own, ...annotations]
                     requestAnimationFrame(() =>
                         requestAnimationFrame(() => this.follow()))

    this[next]('layout') called in press() resolves immediately,
    before the render; called after one yield, it resolves after it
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
`})]}),"chapter$1"),q=i(()=>t(s,{children:[e(o,{children:"The Gaps"}),e(r,{children:"[An Atom Keeps Only Strings, Numbers, Booleans and Null](/inexplicable-phenomena/chemistry/#an-atom-keeps-only-strings-numbers-booleans-and-null)"}),e(c,{}),e(n,{children:"An atom stores a field in the browser only while the value of the field is a string, a number, a boolean or null. It silently skips a field whose value has any other type. A way to store other types is not designed yet."}),t(n,{children:["For that reason, ",e(l,{children:"[the Notes atom](/inexplicable-phenomena/public-reference-manual/#the-notes-atom)"})," stores the notes of the manual as one JSON string and parses the string in a getter, and a Journey stores its path as one string with one place on each line."]}),e(a,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Notes       │  notes = ''      every note, in one JSON string
  └─────────────┘    get all()     JSON.parse(this.notes || '{}')

  ┌─────────────┐
  │ Journey     │  path = ''       its places, one on each line
  └─────────────┘    get places()  this.path.split('\\n')

    an atom stores a string, a number, a boolean or null;
    it silently skips any other value
`})]}),"chapter"),z=g(x),ie=i(()=>t(z,{children:[P(),I(),B(),S(),N(),W(),D(),O(),R(),E(),F(),G(),_(),j(),H(),J(),M(),q()]}),"book");export{ie as book};
