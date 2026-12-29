import { join } from 'node:path';

// The path at which the page of a book is written: under its ADDRESS and never under its name. A name
// is written as a person writes it and contains spaces and punctuation. The address is the slug of
// the name, and a folder on the disk that serves a URL is the address by definition.
export const placeOf = (face: string, route: { address: string }): string =>
    route.address === '/' ? join(face, 'index.html') : join(face, route.address.slice(1), 'index.html');
