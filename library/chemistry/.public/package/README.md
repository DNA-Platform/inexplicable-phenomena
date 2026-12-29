# @dna-platform/chemistry

A reactive component framework for React. A component is a class, called a chemical. The fields of the class are the state of the component, the `view()` method renders the component, and the fields that have the names of CSS properties are its stylesheet.

```tsx
import { $, $Chemical, $Theme, children, styled, theme } from '@dna-platform/chemistry';

class $Palette extends $Theme {            // a theme is a chemical that the chemicals inside it can read
    paper = '#f8f9fa';
    ink = '#202122';
}

class $Card extends $Chemical {            // a styled chemical reads the theme that contains it
    selector = styled.article;
    get background() { return this[theme].paper; }
    get color() { return this[theme].ink; }
    padding = '10px 14px';
    view() { return <article>{this[children]}</article>; }
}

const Palette = $($Palette);
const Card = $($Card);

<Palette><Card>rendered in the palette</Card></Palette>
```

Writing to a field of a chemical re-renders every view that reads the field. Writing to a field of a theme re-renders the styled chemicals inside the theme. `$(A, B)(C)` registers a substitution: for every chemical rendered inside `A`, a request for `B` returns `C`. A page rendered with `renderToString` hydrates with `hydrateRoot`.

React, React DOM and styled-components are peer dependencies. The repository contains the framework's library beside the code: the design, every feature with its promises, and the history of the framework.

MIT.
