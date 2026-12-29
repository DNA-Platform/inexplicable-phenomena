import { ReactNode } from 'react';
import { $Chemical } from './chemical';
import { children, theme } from '../implementation/symbols';

// A theme is a chemical that provides itself: its fields are the values, and its
// children render with them. Subclass it to set the values. A write to a field
// updates the styled chemicals below it. A chemical that is its own theme
// overrides [theme] in the same way and adds no element.
export class $Theme extends $Chemical {
    override get [theme](): this { return this; }
    view(): ReactNode { return this[children]; }
}
