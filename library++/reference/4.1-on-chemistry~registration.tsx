import { $ } from '@dna-platform/chemistry';
import { Theme as PublicTheme } from '@dna-platform/public';
import { Book } from './2-on-books~code.tsx';
import { Design } from './2.3-on-designs~code.tsx';
import { DesignTheme } from './2.3-on-designs~theme.tsx';
import { Theme } from './3.2-on-themes~code.tsx';

$(Book, PublicTheme)(Theme);
$(Design, PublicTheme)(DesignTheme);
