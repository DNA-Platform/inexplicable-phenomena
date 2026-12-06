import { Chapter, Heading, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Part>The Publication</Part>
        <Title>[[ Goldbach ]]</Title>
        <Paragraph>
            The sixth movement and the last line. Axiom: for every n at least 2 there is a k at least 0 with n − k and
            n + k both prime. Π₁; every instance checkable, none generalizable; PA plus Goldbach consistent exactly
            when Goldbach is true; verified to 4·10¹⁸, with Helfgott's ternary case the nearest theorem. The two-sided
            numbers have the symmetry; the one-sided do not; GC is the belief that it holds at the edge one cannot
            see, in the only words PA has (Goldbach through Gödel, The Paper's Flow, 5 November 2026).
        </Paragraph>
        <Section>
            <Heading>Subjective consistency</Heading>
            <Paragraph>
                "That which is not legible within the subject expresses consistency by not being provable" (Goldbach
                through Gödel, The Six Movements, 31 October 2026). And the interpretation the paper ends on: "we
                believe PA expressed its subjective consistency by not expressing GC - we commit to the idea that PA
                can be expressed to have or lack this imagined symmetry and GC is a consequence that should be true
                in modular PA, in which the numbers are two-sided, and false in regular PA in which the numbers are
                one sided (no zero on the other side)" (The Six Movements). Stated as the belief it is: that PA does
                not prove GC is not known and not needed.
            </Paragraph>
        </Section>
        <Section>
            <Heading>The refutation clause</Heading>
            <Paragraph>
                "Therefore if GC proves false by check in PA, we deem PA + GC inconsistent (it would be false there
                too) because we added GC as an axiom to express our belief that PA did not express the criterion
                necessary to express its proof" (The Six Movements, 31 October 2026). A counterexample is a mistake
                about numbers and never only a picture, my ruling of 1 November on the sentence that had made it
                one: "That is a sentence iff this work is not about numbers. Yet the point I am making is that if you
                believe that those conjectures are true statements about numbers (you think prime numbers are numbers
                right) and you believe that those conjectures are true (for various reasons involving checking and
                other analytical number theory results), then you might believe that the numbers of arithmetic always
                were the completion of modular primorials" (The Resolution, 1 November 2026). So the picture claims
                the numbers are the completion of the closed modular arithmetics with the horizon named 0, GC is a
                sentence about numbers that this claim yields, and a counterexample refutes the claim arithmetically,
                exactly as a measured triangle refutes Euclid V for space.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Conjectures as the record of a belief</Heading>
            <Paragraph>
                "We might suggest the axioms we need to adopt are in the form of unsolved conjectures, perhaps the
                conjectures represent the fact that we believe this model and not the previous one" (The Resolution,
                1 November 2026). The unsolved conjectures of this type are not gaps in PA but the axioms that mark a
                choice between two conceptions that are the same theory, the bare one-sided line and that line with
                its horizon resolved to 0; the theory is identical in both, so the choice has to be added, and what
                is added is the family theorems that survive the resolution. Their status, said on 27 October: "Not
                predictions. This is always the thing we were talking about. So we expect them. For them not to be
                true is inconsistent with what we were imagining" (The Mirror at the Horizon, 27 October 2026). With
                L3, Goldbach is also an ascription to zero: 0 is the only pairless even number past 2.
            </Paragraph>
        </Section>
        <Section>
            <Heading>The thesis</Heading>
            <Paragraph>
                Granting Gödel's argument grants the model; the model is the standard ℕ, the one in ℝ; the stance of
                staying in PA, taken by everyone, is the flatness belief, and the flatness belief has one sentence in
                number theory. Everyone who stays in PA already holds Goldbach's conjecture as an axiom; the paper
                reads it off. As a deduction this is invalid and is meant to be: a thesis in the sense
                of <Means>$[[ Church and Turing ]]( Mathematical Library / Turing 1936 )</Means>, confirmed by every
                independent formalization through chart invariance and by every instance.
                Its criteria: every instance checkable; conservative over PA for all it does not decide; it explains
                the sieve theorems rather than being explained by them; its justification extrinsic in Gödel's own
                sense (The Surviving Sentence, 29 October 2026). My own form of it: "Yet... we suspect that it
                stands up to science!" (The Circular Reasoning Thesis, 27 October 2026). The mechanism it rests on
                is <Means>$[[ ./The Mechanism ]]</Means>.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Not part of the result</Heading>
            <Paragraph>
                "You understand that GC as axiom is revolutionary. De Polignac is great but if you are doing a
                condensed version, that is not a part of the result at all. It is a nice corollary" (The Surviving
                Sentence, 29 October 2026). And why the symmetry alone does not deliver it: "DP talks about a much
                bigger universe of truth than GC and TP so it is obvious that if you have that symmetry you are
                proving something stronger than GC too, and thus you aren't drawing the right conclusion from your
                work with equivalent rules of inference QED" (The Two Sieves, 28 October 2026). Twin primes and de
                Polignac are a corollary direction, further adoptions each with its own criteria, and the de Polignac
                identity of 26 October, "GC is de Polignac", stands only as the observation that sum and difference
                are one problem on the circle.
            </Paragraph>
        </Section>
    </Chapter>
);
