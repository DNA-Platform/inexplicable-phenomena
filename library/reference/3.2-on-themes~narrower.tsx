import { $ } from '@dna-platform/chemistry';
import { $Theme } from './3.2-on-themes~code.tsx';

export class $NarrowerTheme extends $Theme {
    override measure = '34rem';
}

export const NarrowerTheme = $($NarrowerTheme);
