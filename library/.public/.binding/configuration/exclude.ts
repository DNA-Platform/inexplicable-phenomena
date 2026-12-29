import type { Configuration } from './configuration';
import { fold } from '../inventory/library';

// The folder names that are never a book, at any depth. A face is not in this set: a face is identified
// by the binding that it contains and not by its name, and the walk skips it for that reason.
const never = new Set(['.binding', '.git', 'node_modules', 'assets']);

// Names are compared as the disk compares them, so a folder named .BINDING on a disk that ignores case is the binding.
export const excluded = (folder: string, chosen: Configuration): boolean =>
    never.has(fold(folder)) || chosen.inventory.exclude.some(one => fold(one) === fold(folder));
