# Scripts

This folder contains the programs that a developer runs from a terminal to develop or run one library. Every binder has the folder. Each library puts its own scripts in the folder of its own binder.

## What belongs here

A program belongs here when all three statements are true:

1. A person starts it from the command line. No other program starts it.
2. No book needs it. No chapter imports it, and no page is drawn or tested with it.
3. The binder does not need it. A bind runs without it, and no file of the binder imports it.

A program that serves the library while a developer writes, captures a page into a file, or renames the files of a book is a script.

## What does not belong here

- Code that a chapter draws, and the tests of that code. They are part of the library, in a manual or in the appendix of a book.
- A step of a bind. It is part of the binder.
- A program that is needed for one moment only. It is not kept.

## Conventions

- A script is one file, named for what it does.
- A script finds its binder as the folder above this folder. It reads the address of the library from `.pubconfig`.
- A script is the library's own, so it can name the books and the addresses of its library. The binder cannot.
- Run a script by its path from the root of the repository: `node <library>/<face>/.binding/scripts/<name>.mjs`. Do not make it a script of `package.json`, because `npm run sync` does not write `package.json` into a copy.
- A script has no chapter. The comment at the top of the file is its documentation.

## Sync

The binder that the package distributes contains this file and no script. `npm run sync` writes this file into the copy of a library and changes no other file of the folder.
