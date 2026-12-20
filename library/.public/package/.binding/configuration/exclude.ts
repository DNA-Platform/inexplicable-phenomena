import type { Configuration } from './configuration';
import { fold } from '../inventory/library';

// WHAT IS NEVER A BOOK, WHEREVER IT STANDS. A face is not here: it is known by holding a binding
// rather than by its name, and the walk skips it on that.
const never = new Set(['.binding', '.git', 'node_modules', 'assets']);

// COMPARED AS THE DISK COMPARES, so a folder named .BINDING on a disk that folds case is the binding it is.
export const excluded = (folder: string, chosen: Configuration): boolean =>
    never.has(fold(folder)) || chosen.inventory.exclude.some(one => fold(one) === fold(folder));
