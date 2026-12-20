# Inexplicable Phenomena

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24544268.svg)](https://doi.org/10.5281/zenodo.24544268)

A library of subjectivity, written by Doug Rubino and published as it is bound at
**https://dna-platform.github.io/inexplicable-phenomena/**.

## The library

This is the second version of the library. It took the first one's place on 20 December 2026.

- **[The .Public Library](https://dna-platform.github.io/inexplicable-phenomena/public-library/)**, the catalogue, whose subject is the library itself.
- **[The .Public Reference Manual](https://dna-platform.github.io/inexplicable-phenomena/public-reference-manual/)**, which holds every piece of code the library runs on, each in the chapter for its type.
- **[The .Public Designs](https://dna-platform.github.io/inexplicable-phenomena/public-designs/)**, where a look is tried before the library wears it.
- **[The .Public Project](https://dna-platform.github.io/inexplicable-phenomena/public-project/)**, the sprints, one chapter each.
- **[Inexplicable .Publication](https://dna-platform.github.io/inexplicable-phenomena/public/)** and **[Inexplicably $Reactive](https://dna-platform.github.io/inexplicable-phenomena/chemistry/)**, the two frameworks the library is written in.
- **[.Doug](https://dna-platform.github.io/inexplicable-phenomena/public-identity/)**, the author's own book.

## The first version

The first version held *The Subject of Arithmetic*, a paper, as part of a larger project to introduce
the notion of subjectivity in a mathematical context as an alternative perspective to incompleteness:
its notebook, its project and its textbook, with the books of mathematics, neuroscience, philosophy and
physics beside them. It is kept whole [as it was released on 25 November 2026](https://github.com/DNA-Platform/inexplicable-phenomena/tree/v2026.11.21-1024711/library), and on Zenodo
at [10.5281/zenodo.24544269](https://doi.org/10.5281/zenodo.24544269).

## How it is made

The books under `library/` are written as code against the `@dna-platform/public` package and bound
into the site under `library/.public/.public` by the binder beside it. The site is committed as it is bound,
so what is published is byte for byte what is here. A push that changes the site deploys it to GitHub
Pages and makes a release, which Zenodo archives under the DOI above.

## Licence

See [LICENSE.md](LICENSE.md).
