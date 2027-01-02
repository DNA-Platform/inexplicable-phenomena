// The workbench that is open on a library. It writes a note in a temporary folder while it is open, with the port that
// it answers on, the address of the site and the address of its browser. A script reads the note here.

import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const placeOfWorkbench = library => {
    const folder = join(tmpdir(), `workbench-${createHash('sha1').update(library).digest('hex').slice(0, 8)}`);
    return { folder, note: join(folder, 'open.json') };
};

// A workbench that was stopped from outside leaves its note behind, so the port is asked before the note is used.
export const openWorkbench = async library => {
    const { note } = placeOfWorkbench(library);
    if (!existsSync(note)) return undefined;
    const open = JSON.parse(readFileSync(note, 'utf8'));
    const answer = await fetch(`http://127.0.0.1:${open.port}/open`, { signal: AbortSignal.timeout(2000) }).catch(() => undefined);
    return answer?.ok === true ? open : undefined;
};
