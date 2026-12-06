import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../mathematics/arithmetic/.notebook/.book';
import { chapter as Cover } from '../../../../../../mathematics/arithmetic/.notebook/.cover';
import { chapter as Synopsis } from '../../../../../../mathematics/arithmetic/.notebook/.synopsis';
import { chapter as Table } from '../../../../../../mathematics/arithmetic/.notebook/.table';
import { chapter as ThePreface1 } from '../../../../../../mathematics/arithmetic/.notebook/1-the-preface';
import { chapter as TheObject2 } from '../../../../../../mathematics/arithmetic/.notebook/2-the-object';
import { chapter as TheMechanism3 } from '../../../../../../mathematics/arithmetic/.notebook/3-the-mechanism';
import { chapter as ZeroForProof4 } from '../../../../../../mathematics/arithmetic/.notebook/4-zero-for-proof';
import { chapter as ZeroAsTheHorizon5 } from '../../../../../../mathematics/arithmetic/.notebook/5-zero-as-the-horizon';
import { chapter as ZeroAsTheCounterexample6 } from '../../../../../../mathematics/arithmetic/.notebook/6-zero-as-the-counterexample';
import { chapter as TwoSidedArithmetic7 } from '../../../../../../mathematics/arithmetic/.notebook/7-two-sided-arithmetic';
import { chapter as TheSurvivingSentence8 } from '../../../../../../mathematics/arithmetic/.notebook/8-the-surviving-sentence';
import { chapter as Goldbach9 } from '../../../../../../mathematics/arithmetic/.notebook/9-goldbach';
import { chapter as TheRulings10 } from '../../../../../../mathematics/arithmetic/.notebook/10-the-rulings';
import { chapter as TheDocuments11 } from '../../../../../../mathematics/arithmetic/.notebook/11-the-documents';
import { chapter as TheSketches12 } from '../../../../../../mathematics/arithmetic/.notebook/12-the-sketches';
import { chapter as TheSources13 } from '../../../../../../mathematics/arithmetic/.notebook/13-the-sources';
import { chapter as TheOptions14 } from '../../../../../../mathematics/arithmetic/.notebook/14-the-options';
import { chapter as TheSubjectOfLogic15 } from '../../../../../../mathematics/arithmetic/.notebook/15-the-subject-of-logic';
import { chapter as ZeroAndInfinity16 } from '../../../../../../mathematics/arithmetic/.notebook/16-zero-and-infinity';
import { chapter as TheSystemP17 } from '../../../../../../mathematics/arithmetic/.notebook/17-the-system-p';
import { chapter as TheParts18 } from '../../../../../../mathematics/arithmetic/.notebook/18-the-parts';
import { chapter as AlwaysABridesmaid19 } from '../../../../../../mathematics/arithmetic/.notebook/19-always-a-bridesmaid';
import { chapter as SystemA20 } from '../../../../../../mathematics/arithmetic/.notebook/20-system-a';
import { chapter as ThePotentialChapters21 } from '../../../../../../mathematics/arithmetic/.notebook/21-the-potential-chapters';
import { chapter as TheSecondSpecification22 } from '../../../../../../mathematics/arithmetic/.notebook/22-the-second-specification';
import { chapter as TheTextbooksFirstSpecification23 } from '../../../../../../mathematics/arithmetic/.notebook/23-the-textbooks-first-specification';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {ThePreface1()}
        {TheObject2()}
        {TheMechanism3()}
        {ZeroForProof4()}
        {ZeroAsTheHorizon5()}
        {ZeroAsTheCounterexample6()}
        {TwoSidedArithmetic7()}
        {TheSurvivingSentence8()}
        {Goldbach9()}
        {TheRulings10()}
        {TheDocuments11()}
        {TheSketches12()}
        {TheSources13()}
        {TheOptions14()}
        {TheSubjectOfLogic15()}
        {ZeroAndInfinity16()}
        {TheSystemP17()}
        {TheParts18()}
        {AlwaysABridesmaid19()}
        {SystemA20()}
        {ThePotentialChapters21()}
        {TheSecondSpecification22()}
        {TheTextbooksFirstSpecification23()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
