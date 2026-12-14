var f=Object.defineProperty;var i=(b,y)=>f(b,"name",{value:y,configurable:!0});import{jsxs as a,jsx as e}from"react/jsx-runtime";import{$ as g}from"@dna-platform/chemistry";import{C as l,$ as k}from"./2.3.4-on-code-abstractions~code-DkGoA9TY.js";import{Title as t,Author as v,Subject as x,Section as p,Paragraph as n,Content as r,Parenthetical as $,Word as d,Part as h,Means as o,Append as c}from"@dna-platform/public";import{C as s,a as T,T as m,b as A,c as C,F as w,P as u}from"./1.1-on-contents~code-BOZAetRv.js";import{c as I}from"./.synopsis-Dmn8ulzT.js";import"react";import"styled-components";import"highlight.js";const B=i(()=>a(s,{children:[e(T,{}),a(t,{children:["[Inexplicably $Reactive](/inexplicable-phenomena/chemistry/)",e(m,{children:"Inexplicably"}),e(m,{children:"$Reactive"})]}),e(v,{children:"[Doug](/inexplicable-phenomena/public-identity/)"}),e(x,{children:"[Inexplicable Phenomena](/inexplicable-phenomena/public-library/)"}),e(A,{children:"The reactive framework the library is built on."})]}),"chapter$g"),P=i(()=>a(s,{children:[e(C,{}),e(t,{children:"[Table of Contents](/inexplicable-phenomena/chemistry/#table-of-contents)"}),a(p,{children:[e(w,{children:"[The Conventions](/inexplicable-phenomena/chemistry/#the-conventions)"}),e(n,{children:e(r,{children:"[A Chemical Is a Class, and a Page Writes Its Component](/inexplicable-phenomena/chemistry/#a-chemical-is-a-class-and-a-page-writes-its-component)"})}),e(n,{children:e(r,{children:"[The Spelling of a Field Says Who May Write It](/inexplicable-phenomena/chemistry/#the-spelling-of-a-field-says-who-may-write-it)"})}),e(n,{children:e(r,{children:"[A Press Assigns a Fresh Value](/inexplicable-phenomena/chemistry/#a-press-assigns-a-fresh-value)"})}),e(n,{children:e(r,{children:"[What Is Written Inside Arrives in a Constructor Named for the Class](/inexplicable-phenomena/chemistry/#what-is-written-inside-arrives-in-a-constructor-named-for-the-class)"})}),e(n,{children:e(r,{children:"[A Part Is Asked For in the Method That Draws It](/inexplicable-phenomena/chemistry/#a-part-is-asked-for-in-the-method-that-draws-it)"})}),e(n,{children:e(r,{children:"[A Stand-In Is Registered Once, Before Anything Draws](/inexplicable-phenomena/chemistry/#a-stand-in-is-registered-once-before-anything-draws)"})}),e(n,{children:e(r,{children:"[Work on the Page Waits for a Phase, Not a Hook](/inexplicable-phenomena/chemistry/#work-on-the-page-waits-for-a-phase-not-a-hook)"})}),e(n,{children:e(r,{children:"[State Shared Across a Page Is an Atom Made Once](/inexplicable-phenomena/chemistry/#state-shared-across-a-page-is-an-atom-made-once)"})}),e(n,{children:e(r,{children:"[A Theme Reaches Every Rule Through the Chemical That Provides It](/inexplicable-phenomena/chemistry/#a-theme-reaches-every-rule-through-the-chemical-that-provides-it)"})})]}),a(p,{children:[e(w,{children:"[The Gaps](/inexplicable-phenomena/chemistry/#the-gaps)"}),e(n,{children:e(r,{children:"[A Component Written Over Another Is Not Seen as a Change](/inexplicable-phenomena/chemistry/#a-component-written-over-another-is-not-seen-as-a-change)"})}),e(n,{children:e(r,{children:"[A Word a Chapter Writes Is Never Asked For](/inexplicable-phenomena/chemistry/#a-word-a-chapter-writes-is-never-asked-for)"})}),e(n,{children:e(r,{children:"[A Phase Asked in a Handler's Body Answers at Once](/inexplicable-phenomena/chemistry/#a-phase-asked-in-a-handlers-body-answers-at-once)"})}),e(n,{children:e(r,{children:"[An Atom Keeps Only Strings, Numbers, Booleans and Null](/inexplicable-phenomena/chemistry/#an-atom-keeps-only-strings-numbers-booleans-and-null)"})}),a(n,{children:[e($,{}),e(d,{children:e(r,{children:"[Chemistry](/inexplicable-phenomena/chemistry/)"})}),e(d,{children:e(r,{children:"[Synopsis](/inexplicable-phenomena/chemistry/#synopsis)"})}),e(d,{children:e(r,{children:"[Table of Contents](/inexplicable-phenomena/chemistry/#table-of-contents)"})})]})]})]}),"chapter$f"),S=i(()=>a(s,{children:[e(u,{}),e(h,{children:"The Conventions"}),e(t,{children:"[The Conventions](/inexplicable-phenomena/chemistry/#the-conventions)"}),a(n,{children:["How $Chemistry is meant to be used, one convention a chapter, each drawn in characters and each reaching the place in the ",e(o,{children:"[manual](/inexplicable-phenomena/public-reference-manual/)"})," whose code shows it."]})]}),"chapter$e"),W=i(()=>a(s,{children:[e(h,{children:"The Conventions"}),e(t,{children:"[A Chemical Is a Class, and a Page Writes Its Component](/inexplicable-phenomena/chemistry/#a-chemical-is-a-class-and-a-page-writes-its-component)"}),e(l,{}),e(n,{children:"A chemical is a class whose fields are its state and whose view draws them, and a page writes the component made from it. $Lamp is the class, Lamp = $($Lamp) is the component, and each Lamp a page writes is a lamp of its own, made from the class by $Chemistry; no author constructs the instance that draws."}),a(n,{children:["In the manual, $Lamp is the class and ",e(o,{children:"[Lamp is what a page writes](/inexplicable-phenomena/public-reference-manual/#lamp-is-what-a-page-writes)"}),"."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ $Lamp       │  class $Lamp extends $Chemical
  └─────────────┘    its fields are its state, and its view draws them

  ┌─────────────┐
  │ Lamp        │  export const Lamp = $($Lamp)
  └─────────────┘    what a page writes; each Lamp written is a lamp
                     of its own, made from the class
`})]}),"chapter$d"),L=i(()=>a(s,{children:[e(h,{children:"The Conventions"}),e(t,{children:"[The Spelling of a Field Says Who May Write It](/inexplicable-phenomena/chemistry/#the-spelling-of-a-field-says-who-may-write-it)"}),e(l,{}),e(n,{children:"A field's name says who may write it. $lit, with a dollar, is one the page may set, by writing lit; warmth is the chemical's own, and as live; _presses, with an underscore, is inert, and a write to it draws nothing. The name decides unless @inert() or @reactive() says otherwise."}),e(n,{children:"Only a property the instance holds is watched, so a field is declared with a value. Declared with ?: alone it is not there in this library's compilation, and a write to it never draws."}),a(n,{children:["In the manual, the dollar sign ",e(o,{children:"[says who may write](/inexplicable-phenomena/public-reference-manual/#says-who-may-write)"}),"."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ $Lamp       │  $lit = false      the page may write it, as lit
  └─────────────┘  warmth = 0        its own, and as live
                   _presses = 0      inert: a write draws nothing

    $shut: boolean | undefined = undefined    held, so watched
    $shut?: boolean                           never held, never watched
`})]}),"chapter$c"),N=i(()=>a(s,{children:[e(h,{children:"The Conventions"}),e(t,{children:"[A Press Assigns a Fresh Value](/inexplicable-phenomena/chemistry/#a-press-assigns-a-fresh-value)"}),e(l,{}),e(n,{children:"A press is a method of the chemical, handed to onClick itself or through an arrow, that writes a fresh value to the field holding the state, never changing the old value in place."}),e(n,{children:"$Chemistry binds every method with a reactive name, hears a write and compares it by value, so an equal value draws nothing, and it draws all one press wrote once, when the press returns."}),a(n,{children:["The manual's Switch is ",e(o,{children:"[a word a reader presses](/inexplicable-phenomena/public-reference-manual/#a-word-a-reader-presses)"}),", and its press writes its Book's annotations as a new list."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Switch      │  press()
  └─────────────┘    book.$is = [chosen, ...annotations]

    a new list, never the old one changed in place; a value equal
    to the last draws nothing, and all one press writes is drawn
    once, when it returns
`})]}),"chapter$b"),O=i(()=>a(s,{children:[e(h,{children:"The Conventions"}),e(t,{children:"[What Is Written Inside Arrives in a Constructor Named for the Class](/inexplicable-phenomena/chemistry/#what-is-written-inside-arrives-in-a-constructor-named-for-the-class)"}),e(l,{}),e(n,{children:"What is written inside a chemical arrives in its bond constructor, a method named for its class, as the instances they are."}),e(n,{children:"In a subclass the bond constructor calls its parent's by name first, and $Chemistry raises if one on the chain was not called. Then it sets what the instance must own, since a value written beside a field is made once, and an object made there would be shared by every instance."}),a(n,{children:["In the manual, the lamps written inside a chandelier ",e(o,{children:"[arrive in a constructor named for its class](/inexplicable-phenomena/public-reference-manual/#arrive-in-a-constructor-named-for-its-class)"}),"."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ $Chandelier │  $Chandelier(...lamps)
  └──────┬──────┘    this.lamps = lamps
         │ ◆ holds many
  ┌──────┴──────┐
  │ $Lamp       │  written inside it, arriving as lamps
  └─────────────┘

    in a subclass, the parent's first: super.$Book(...chemicals)
    a value written beside a field is made once, and shared by all
`})]}),"chapter$a"),D=i(()=>a(s,{children:[e(h,{children:"The Conventions"}),e(t,{children:"[A Part Is Asked For in the Method That Draws It](/inexplicable-phenomena/chemistry/#a-part-is-asked-for-in-the-method-that-draws-it)"}),e(l,{}),e(n,{children:"A view asks $ for each part in the method that draws it. $ answers from what is registered for the asking chemical and then for each chemical holding it, so an ask made at the top of a module, where nothing is asking, gets the bare component."}),e(n,{children:"A chemical already held is drawn as $(chemical), the same instance, its bond constructor not run again."}),a(n,{children:["The manual's ",e(o,{children:"[Book draws its Running Head itself](/inexplicable-phenomena/public-reference-manual/#a-book-draws-its-running-head-itself)"}),", asking for it as it writes."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Book        │  write()
  └─────────────┘    const RunningHead = $(runningHead)

                   pages()
                     const Chemical = $(chemical)

    asked as it draws, so what stands in for a running head here,
    or in what holds the Book, is what draws; a chapter it holds
    is drawn as itself, and not made again
`})]}),"chapter$9"),F=i(()=>a(s,{children:[e(h,{children:"The Conventions"}),e(t,{children:"[A Stand-In Is Registered Once, Before Anything Draws](/inexplicable-phenomena/chemistry/#a-stand-in-is-registered-once-before-anything-draws)"}),e(l,{}),e(n,{children:"One line at the top of a module says what stands in for a part in a place: $(Book, PublicTheme)(Theme) reads, for a Book, a Public Theme is the library's Theme. The base Book asks for its theme as it defines itself, so every Book gets the library's."}),e(n,{children:"A registration is configuration, refused while anything draws. A subclass inherits what was registered for its base unless it registers its own, as a Design registers the Design Theme."}),a(n,{children:["The manual calls it ",e(o,{children:"[what stands for a thing in a place](/inexplicable-phenomena/public-reference-manual/#what-stands-for-a-thing-in-a-place)"}),"."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Book        │  $(Book, PublicTheme)(Theme)
  └──────┬──────┘    for a Book, a Public Theme is the library's Theme
         △ is a
  ┌──────┴──────┐
  │ Design      │  $(Design, PublicTheme)(DesignTheme)
  └─────────────┘    its own, in place of the one it would inherit

    one line at the top of a module, before anything draws
`})]}),"chapter$8"),R=i(()=>a(s,{children:[e(h,{children:"The Conventions"}),e(t,{children:"[Work on the Page Waits for a Phase, Not a Hook](/inexplicable-phenomena/chemistry/#work-on-the-page-waits-for-a-phase-not-a-hook)"}),e(l,{}),e(n,{children:"A chemical that needs the page chains its work on this[next]('mount') in its bond constructor, and takes it down when this[next]('unmount') resolves. Each phase is a promise its own component keeps, and one already passed answers at once, so the work needs no hook."}),e(n,{children:"The bond constructor stays synchronous. An await would make it asynchronous: its chain would go unchecked, and the chemical would be drawn again when the promise settled."}),a(n,{children:["The manual's Book hears its reader's keys and presses ",e(o,{children:"[once it is on the page](/inexplicable-phenomena/public-reference-manual/#once-it-is-on-the-page)"}),"."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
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
`})]}),"chapter$7"),j=i(()=>a(s,{children:[e(h,{children:"The Conventions"}),e(t,{children:"[State Shared Across a Page Is an Atom Made Once](/inexplicable-phenomena/chemistry/#state-shared-across-a-page-is-an-atom-made-once)"}),e(l,{}),e(n,{children:"State a page shares is an atom: a subclass of $Atom constructed once in its module, as journey = new $Journey(). Every construction answers its class's one instance, kept in the browser under the class's name."}),e(n,{children:"Any chemical reads it with no subscription written, and a chemical that read it while drawing is drawn again when it changes, through its methods or by a write to a field."}),a(n,{children:["The manual's Journey is ",e(o,{children:"[kept in the browser](/inexplicable-phenomena/public-reference-manual/#kept-in-the-browser)"}),", and every Book reads it."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Journey     │  export const journey = new $Journey()
  └─────────────┘    one, made in its module, kept in the browser

  ┌─────────────┐
  │ Book        │  journey.arrive(this.$bookmark)   through its methods
  └─────────────┘  journey.opening = ''              or a write to a field

    a chemical that read it while drawing is drawn again when it changes
`})]}),"chapter$6"),G=i(()=>a(s,{children:[e(h,{children:"The Conventions"}),e(t,{children:"[A Theme Reaches Every Rule Through the Chemical That Provides It](/inexplicable-phenomena/chemistry/#a-theme-reaches-every-rule-through-the-chemical-that-provides-it)"}),e(l,{}),e(n,{children:"A theme is a class whose fields are its values. A chemical whose theme differs from the one it was handed provides its own to everything it draws, and each styled rule reads a value through it, as theme.ink."}),e(n,{children:"A field written on the theme repaints every rule that read it."}),a(n,{children:["In the manual, a Book that needs a look of its own ",e(o,{children:"[has a Theme of its own](/inexplicable-phenomena/public-reference-manual/#has-a-theme-of-its-own)"}),"."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Book        │  provides its Theme to everything it draws
  └──────┬──────┘
         │ ◆ has one
  ┌──────┴──────┐
  │ Theme       │  ink   paper   link   pencilGrey   ...
  └─────────────┘    a class whose fields are its values

    each rule reads a value through it:  \${({ theme }) => theme.ink}
    and a field written repaints every rule that read it
`})]}),"chapter$5"),H=i(()=>a(s,{children:[e(u,{}),e(h,{children:"The Gaps"}),e(t,{children:"[The Gaps](/inexplicable-phenomena/chemistry/#the-gaps)"}),e(n,{children:"Where $Chemistry cannot yet do what the library needs, and what the library does in its place, each a pitch to $Chemistry."})]}),"chapter$4"),J=i(()=>a(s,{children:[e(h,{children:"The Gaps"}),e(t,{children:"[A Component Written Over Another Is Not Seen as a Change](/inexplicable-phenomena/chemistry/#a-component-written-over-another-is-not-seen-as-a-change)"}),e(l,{}),e(n,{children:"$Chemistry compares functions by their source, and every component it makes is the same arrow, so a component written over another is not a change: an accessor takes the new value and draws nothing, and a plain field keeps the old."}),a(n,{children:["The manual's Design shows its devices ",e(o,{children:"[one at a time](/inexplicable-phenomena/public-reference-manual/#one-at-a-time)"}),", and to change one it writes its Book's annotations twice, first without the devices and then with the one chosen. Whether $Chemistry should see the change is a pitch still open."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Design      │  ‹Phone Device›  written over by  ‹Tablet Device›
  └─────────────┘    the same arrow to $Chemistry, so no change is seen

                   show(device)
                     this.$is = others
                     this.$is = [device, ...others]
`})]}),"chapter$3"),M=i(()=>a(s,{children:[e(h,{children:"The Gaps"}),e(t,{children:"[A Word a Chapter Writes Is Never Asked For](/inexplicable-phenomena/chemistry/#a-word-a-chapter-writes-is-never-asked-for)"}),e(l,{}),e(n,{children:"A registration answers only an ask, and a word a chapter writes is made from the chapter's children before any code asks for it, so no registration reaches it."}),e(n,{children:"So the library subclasses the package's class once and exports it under the framework's name, Chapter = $($Chapter), and every chapter imports it from the library's code. Asking there is a pitch, parked."}),a(n,{children:["In the manual, Book and Chapter are ",e(o,{children:"[subclassed once, at the base](/inexplicable-phenomena/public-reference-manual/#subclassed-once-at-the-base)"}),"."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Chapter     │  the package's: no registration reaches it
  └──────┬──────┘  when a chapter writes it
         △ is a
  ┌──────┴──────┐
  │ Chapter     │  the library's: export const Chapter = $($Chapter)
  └─────────────┘    imported by every chapter from the library's code
`})]}),"chapter$2"),E=i(()=>a(s,{children:[e(h,{children:"The Gaps"}),e(t,{children:"[A Phase Asked in a Handler's Body Answers at Once](/inexplicable-phenomena/chemistry/#a-phase-asked-in-a-handlers-body-answers-at-once)"}),e(l,{}),e(n,{children:"What a handler writes is drawn only after the handler returns, and this[next] answers the asking chemical's own phase, so this[next]('layout') asked in the handler's body answers at once, before the draw its write causes."}),e(n,{children:"Asked after one yield it answers after the draw, provided the write reacted the chemical that asks."}),a(n,{children:["The manual's Tab, ",e(o,{children:"[a Switch in a family](/inexplicable-phenomena/public-reference-manual/#a-switch-in-a-family)"}),", keeps its listing's bar in view after a press by waiting two frames and then finding the bar by its class."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Tab         │  press()
  └─────────────┘    book.$is = [own, ...annotations]
                     requestAnimationFrame(() =>
                         requestAnimationFrame(() => this.follow()))

    this[next]('layout') asked in the press answers at once, before
    the draw; asked after one yield, it answers after it
`})]}),"chapter$1"),q=i(()=>a(s,{children:[e(h,{children:"The Gaps"}),e(t,{children:"[An Atom Keeps Only Strings, Numbers, Booleans and Null](/inexplicable-phenomena/chemistry/#an-atom-keeps-only-strings-numbers-booleans-and-null)"}),e(l,{}),e(n,{children:"An atom keeps a field in the browser only while it holds a string, a number, a boolean or null, and a field holding anything else is let go without a word. A way to keep anything else is a design still owed."}),a(n,{children:["So the manual's notes are one JSON string read again in a getter, kept by ",e(o,{children:"[the Notes atom](/inexplicable-phenomena/public-reference-manual/#the-notes-atom)"}),", and a journey's path is its places, one to a line."]}),e(c,{identifier:"abstraction",type:".txt",children:`  ┌─────────────┐
  │ Notes       │  notes = ''      every note, in one JSON string
  └─────────────┘    get all()     JSON.parse(this.notes || '{}')

  ┌─────────────┐
  │ Journey     │  path = ''       its places, one to a line
  └─────────────┘    get places()  this.path.split('\\n')

    a string, a number, a boolean or null is kept;
    anything else is let go without a word
`})]}),"chapter"),K=g(k),ae=i(()=>a(K,{children:[B(),I(),P(),S(),W(),L(),N(),O(),D(),F(),R(),j(),G(),H(),J(),M(),E(),q()]}),"book");export{ae as book};
