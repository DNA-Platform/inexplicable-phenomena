# Hacking Lean
## A Reflection on Riemann

People have been looking for a soundness bug in Lean's kernel, the small trusted core that accepts or rejects a finished proof, and re-checking the proof with external checkers, independent implementations of that kernel written by other people in other languages, on the theory that one bug is unlikely to be three. That does not seem to be where the problem is, although not every checker got through the whole proof. So I want to explore the other option: what it might look like to hack mathematics itself. What follows is a sketch of one, based on mutual consistency, and it takes the form of a play.

[Description: the parts of the play, drawn as a schematic. A circle. The Author stands outside it, third person omniscient, in no theory. Inside, the Narrator above, dependent type theory, third person limited. Under it the Language, L-functions, carried on an arrow between the Star, function-field arithmetic, and the Costar, number-field arithmetic, each of them first person. The Audience sits below a line across the bottom, in no theory. Under the circle: the play is about the Riemann Hypothesis.]

### Citations

Checked 22 November 2026. Everything the main text asserts comes from these.

- [Lean verification of the Riemann Hypothesis](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/). The Lean and Mathlib communities' own statement, issued 21 November 2026 and endorsed by the Lean FRO and the Mathlib Initiative, certifying both the formal statement and the proof. It also records that the theorem is stated against Mathlib's own definition, which excludes the trivial zeros and the point s = 1.
- [riemann-hypothesis-verified](https://github.com/science-markets/riemann-hypothesis-verified). A reproducible audit of what the checking does and does not establish: 175,187 of 175,187 modules compiling, nanoda, an independent kernel written in Rust, accepting the full export, and con-leche accepting about 1.47 million declarations.
- The same audit is where the second sentence gets complicated. con-leche and con-ron, as bundled with Lean v4.36.0, refuse a mutual inductive block with a reflexive member, and this proof contains one. So not every checker read the whole thing.
- [Lean4Lean: Verifying a Typechecker for Lean, in Lean](https://arxiv.org/abs/2403.14064). Mario Carneiro on why external checkers exist at all: Lean 4 moved kernel extensions into C++, soundness bugs crept in, and the port lost the external checkers that used to catch them. His own checker is written in Lean so it can itself be verified, reads all of Lean, Batteries and Mathlib, runs 20 to 50 percent slower than the C++ kernel, and has already found and fixed one soundness bug.
- The proof itself is a Lean 4 library of roughly 17 million lines, released by Levent Alpöge and developed with Claude, covering the Riemann Hypothesis and the Generalized Riemann Hypothesis. No conventional write-up came with it, so human review is still open.

---

### Outline

Six parts. Built one at a time, and nothing below the first is written yet.

1. **The opening.** Written. The kernel is not where the hole is, so look at the mathematics instead.
2. **The cast.** The figure. Who is in the play, and what person each of them speaks in. The next thing to build.
3. **Authority.** Your Gödel paragraphs from the notes below: what his results did to our sense of what can be formalized, and how little followed in practice; the size of his sentence, and the smaller ones found since; and the rule that a system asserting its own consistency is inconsistent, while another system can assert it from outside.
4. **The exploit.** Mutual consistency. The two arithmetics vouch for each other in a language the narrator checks and cannot interpret, and what they could be smuggling is the consistency of the narrator.
5. **The escape.** Andy is not who Red and the Warden take him for. The identity is built from inside, with tools Red gave him and access the Warden gave him, and what walks out is not what went in.
6. **The curtain.** Hilbert claps.

The Shawshank reading rides on 5 as annotations rather than as prose, on your ruling of 22 November 2026.

### Notes

What follows is a play. I don't think this is what happened; I think it might be an interesting way to look at what happened. Gödel wrote it. Lean narrates it the way a verifier narrates anything, one step at a time, each line checked, the whole never in view. And the two arithmetics in it speak to each other in a language Lean can read and cannot interpret.

## The Play

Cast

- Author: Gödel — third person unlimited
- Narrator: Lean, dependent type theory — third person limited
- Perspective 1: Function-field arithmetic — first person, speaking in second person
- Perspective 2: Number-field arithmetic — first person, speaking in second person
- Language: L-functions
- Audience: David Hilbert

The audience claps.

[The figure on the page is the cast, and it corrects the list above in two places, checked 22 November 2026 and ruled by me the same day]

- The author is third person omniscient. Third person unlimited is not a term anyone uses.
- "First person, speaking in second person" is not a point of view. Second person means the reader is put in the story; two characters calling each other "you" is dialogue. Both actors are first person, and the arrow between them is the talking.
- The arrow carries L-functions, the thing that has to agree across the correspondence at every place. Automorphic forms are what one side is made of. The L-function is what makes a sentence legible on both sides.
- Lean stays third person limited on my ruling, against the fifth mode, third person objective, which reports only observable actions and no inner thoughts.
- Worth using: the asymmetry runs through Langlands as well as through Riemann. Lafforgue settled the function field case for GL_r completely, and over number fields the full correspondence is still out of reach. The star and the costar are unequal in the language too.
- The Author stands in no theory, and that is the point of him. He provides the constructions, which do not have to be justified, and he can introduce whichever ones he wants. Not Gödel in the figure.
- The Audience is just the audience. No Hilbert.

[Notes for the play, 22 November 2026. My own words, not yet written into prose]

- Andy isn't the man Red or the Warden thinks he is. He gets tools from Red and makes it clear that he won't do anything wrong. He gets access to the outside world from the Warden. But he creates a new identity outside, and when he does get out, he's not Andy anymore. A new person has appeared.
- The Warden is one of the two characters saying things about Andy. He is reporting Andy from his perspective, so we can see why Andy gets a suit and an identity.
- The exploit, as a guess: the automorphic forms that Langlands uses to move results from one place to another might be able to encrypt results the author has secretly engineered. Lean can't access them. It can't see the meaning of the form because it can't decrypt it. But he sees that the other theory can use it. Are automorphic forms how the two characters talk to each other about things Lean would disagree with if he could read the code? They might encrypt the consistency of Lean. 

### Authority

Godel famously demonstrated his proof of the incompleteness of arithmeric (and related systems) by constructing a sentence whose proof would contradict the meaning Godel embedded in it. His sentence can be understood as a witness to omega-incompleteness: a universal statement thatwhere each case cand be verified independently but where no proof of the universal can be found. This sentence is usually referred to as G, and Godel reasoned that this statement is equivalent to Con(PA), which expresses the logical consistency of the system that it happens to be expressed it. Even so, one can use another system like ZFC, which includes the tools developed in Model Theory, to show that PA is consistent. The standard model of arithmetic can be understood in this context, and ZFC can now be seen as the authority on arithmetic instead of a smaller system like PA. 


Watching the Riemann story unfold has been fascinating. It’s humbling to imagine that we might be staring at a profound mathematical truth that we might not be able to understand. Hopefully mathematicians will be able to simplify this one extract the critical insights. But we know that proofs can be unbounded in length, so if not this proof, what about the next one, and the next? What happens ten years from now?
- [Annotation]: This reminds me of Scott Aaronson talking about the difference between classic and quantum computing. In theory, the same functions are computable, but in practice, quantum computers can compute this that no classical system will be able to verify. Clearly in this analogy, we humans are the classical system, and this proof is a product of the quantum realm

It has always been my suspicion that results related to the distribution of the primes might be unprovable. {state something about variants which are not equivalent but exist in situations that have more symmetry have elementary solutions, so that maybe symmetry is the key } 
- Find references to problem that are not equivalent to RH but that have sinple proofs in more circular or modular contexts like finite modular arithmetics etc

---

[A list of what I want the part above to look like]
# Paragraphs
- A paragraph about Godel, and how his results have changed the way the we understand the limitations of what can be formalized. Yet there has barely been any practical consequences.
- A paragraph about the astronomical size of Godel's sentence, and a quick note about other explorations into the size of Godel sentences which have found to be more managable 
- A paragraph about incompleteness and how a system that can prove its own consistency is inconsistent, and yet other systems can express the consistency of a system from without  
- Asking a question, accented prominently: could the proof of Riemann

---

# Parked

Things we might use and haven't yet. Nothing here is on the page.

## The Play

Cast

- Author: Gödel — third person unlimited
- Narrator: Lean, dependent type theory — third person limited
- Perspective 1: Function-field arithmetic — first person, speaking in second person
- Perspective 2: Number-field arithmetic — first person, speaking in second person
- Language: L-functions
- Audience: David Hilbert

The narrator is Morgan Freeman in The Shawshank Redemption: he tells the prison break as he saw it, never seeing how it was built. Andy might be RH.

## André Weil wrote the Rosetta Stone in prison

For you to read. Checked against real sources, 22 November 2026, and the parts that are not settled are marked as not settled.

- Weil was jailed over his military obligations, held first at Le Havre, then at Rouen, from February to early May 1940.
- From that cell he wrote his sister Simone a long letter about his work, after she asked him what he was doing. He opened it by warning her that "you will understand nothing of what follows," and then sketched, over about fourteen pages, what he called a **Rosetta stone** for mathematics.
- The Rosetta stone is three columns: number fields on one side, the algebraic functions of a complex variable on the other, and in the middle a subject he proposes as the bridge, **function fields over a finite field**.
- After he got out and left for the United States, he proved the Riemann Hypothesis for the function field case. The number field case is still open.
- NOT SETTLED: the exact letter. One source dates a prison letter 28 March 1940; Michèle Audin reproduces a different Rouen letter, to Henri Cartan, dated 21 March 1940. Which one is the Rosetta Stone letter is not clearly settled by what I read, so the date should not be stated as fact.

So the man who built the translation between your two perspectives wrote it in a cell, and then proved the thing on one side of it and never got it across. That is yours to use or leave.

Sources: [Peter Woit, "Weil's Letter From Prison"](https://www.math.columbia.edu/~woit/wordpress/?p=153) · [Quanta, "A Rosetta Stone for Mathematics"](https://www.quantamagazine.org/a-rosetta-stone-for-mathematics-20240506/) · [MacTutor, "André Weil writes from Rouen prison"](https://mathshistory.st-andrews.ac.uk/Extras/Weil_prison) · [The Paris Review](https://www.theparisreview.org/blog/?p=168230) · [Michèle Audin, "Encore une lettre"](https://audin.pages.math.unistra.fr/histoire/EncoreUneLettre.pdf)

## Owed

- The braced sentence in Notes, on variants not equivalent to RH that have elementary solutions where there is more symmetry. Yours to write.
- The references it wants: problems with simple proofs in more circular or modular contexts. Function fields over finite fields is the standing case; the rest found against real sources, not from memory. 