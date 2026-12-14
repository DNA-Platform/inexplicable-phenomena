import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../chemistry/.book';
import { chapter as Cover } from '../../../../chemistry/.cover';
import { chapter as Synopsis } from '../../../../chemistry/.synopsis';
import { chapter as Table } from '../../../../chemistry/.table';
import { chapter as TheConventions1 } from '../../../../chemistry/1-the-conventions';
import { chapter as AChemicalIsAClassAndAPageWritesItsComponent } from '../../../../chemistry/1.1-a-chemical-is-a-class-and-a-page-writes-its-component';
import { chapter as TheSpellingOfAFieldSaysWhoMayWriteIt } from '../../../../chemistry/1.2-the-spelling-of-a-field-says-who-may-write-it';
import { chapter as APressAssignsAFreshValue } from '../../../../chemistry/1.3-a-press-assigns-a-fresh-value';
import { chapter as WhatIsWrittenInsideArrivesInAConstructorNamedForTheClass } from '../../../../chemistry/1.4-what-is-written-inside-arrives-in-a-constructor-named-for-the-class';
import { chapter as APartIsAskedForInTheMethodThatDrawsIt } from '../../../../chemistry/1.5-a-part-is-asked-for-in-the-method-that-draws-it';
import { chapter as AStandInIsRegisteredOnceBeforeAnythingDraws } from '../../../../chemistry/1.6-a-stand-in-is-registered-once-before-anything-draws';
import { chapter as WorkOnThePageWaitsForAPhaseNotAHook } from '../../../../chemistry/1.7-work-on-the-page-waits-for-a-phase-not-a-hook';
import { chapter as StateSharedAcrossAPageIsAnAtomMadeOnce } from '../../../../chemistry/1.8-state-shared-across-a-page-is-an-atom-made-once';
import { chapter as AThemeReachesEveryRuleThroughTheChemicalThatProvidesIt } from '../../../../chemistry/1.9-a-theme-reaches-every-rule-through-the-chemical-that-provides-it';
import { chapter as TheGaps2 } from '../../../../chemistry/2-the-gaps';
import { chapter as AComponentWrittenOverAnotherIsNotSeenAsAChange } from '../../../../chemistry/2.1-a-component-written-over-another-is-not-seen-as-a-change';
import { chapter as AWordAChapterWritesIsNeverAskedFor } from '../../../../chemistry/2.2-a-word-a-chapter-writes-is-never-asked-for';
import { chapter as APhaseAskedInAHandlersBodyAnswersAtOnce } from '../../../../chemistry/2.3-a-phase-asked-in-a-handlers-body-answers-at-once';
import { chapter as AnAtomKeepsOnlyStringsNumbersBooleansAndNull } from '../../../../chemistry/2.4-an-atom-keeps-only-strings-numbers-booleans-and-null';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheConventions1()}
        {AChemicalIsAClassAndAPageWritesItsComponent()}
        {TheSpellingOfAFieldSaysWhoMayWriteIt()}
        {APressAssignsAFreshValue()}
        {WhatIsWrittenInsideArrivesInAConstructorNamedForTheClass()}
        {APartIsAskedForInTheMethodThatDrawsIt()}
        {AStandInIsRegisteredOnceBeforeAnythingDraws()}
        {WorkOnThePageWaitsForAPhaseNotAHook()}
        {StateSharedAcrossAPageIsAnAtomMadeOnce()}
        {AThemeReachesEveryRuleThroughTheChemicalThatProvidesIt()}
        {TheGaps2()}
        {AComponentWrittenOverAnotherIsNotSeenAsAChange()}
        {AWordAChapterWritesIsNeverAskedFor()}
        {APhaseAskedInAHandlersBodyAnswersAtOnce()}
        {AnAtomKeepsOnlyStringsNumbersBooleansAndNull()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
