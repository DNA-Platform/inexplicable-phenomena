import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../.book';
import { chapter as Cover } from '../../../.cover';
import { chapter as Synopsis } from '../../../.synopsis';
import { chapter as Table } from '../../../.table';
import { chapter as TheStrategy1 } from '../../../1-the-strategy';
import { chapter as SubclassingAndComposition } from '../../../1.1-subclassing-and-composition';
import { chapter as TheTest } from '../../../1.2-the-test';
import { chapter as WhereAClassLives } from '../../../1.3-where-a-class-lives';
import { chapter as HowASubjectCustomises } from '../../../1.4-how-a-subject-customises';
import { chapter as ThreeSubjectsWorked } from '../../../1.5-three-subjects-worked';
import { chapter as TheConventions2 } from '../../../2-the-conventions';
import { chapter as AnAbstractKindIsATypeSaidOfAWriting } from '../../../2.1-an-abstract-kind-is-a-type-said-of-a-writing';
import { chapter as SubclassOnceAtTheBase } from '../../../2.2-subclass-once-at-the-base';
import { chapter as TheLayoutReadsTypes } from '../../../2.3-the-layout-reads-types';
import { chapter as TheBookConfersTypesAtBind } from '../../../2.4-the-book-confers-types-at-bind';
import { chapter as ATypeDrawsThroughALayerOrItsNote } from '../../../2.5-a-type-draws-through-a-layer-or-its-note';
import { chapter as AFaceIsASubclassOfAType } from '../../../2.6-a-face-is-a-subclass-of-a-type';
import { chapter as AFamilyRegulatesByExpression } from '../../../2.7-a-family-regulates-by-expression';
import { chapter as TheGaps3 } from '../../../3-the-gaps';
import { chapter as ATypeCannotChangeWhatItsWritingWrites } from '../../../3.1-a-type-cannot-change-what-its-writing-writes';
import { chapter as ATypeCannotGiveItsWritingAMember } from '../../../3.2-a-type-cannot-give-its-writing-a-member';
import { chapter as TwoLooksOnOneElementResolveByOrder } from '../../../3.3-two-looks-on-one-element-resolve-by-order';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheStrategy1()}
        {SubclassingAndComposition()}
        {TheTest()}
        {WhereAClassLives()}
        {HowASubjectCustomises()}
        {ThreeSubjectsWorked()}
        {TheConventions2()}
        {AnAbstractKindIsATypeSaidOfAWriting()}
        {SubclassOnceAtTheBase()}
        {TheLayoutReadsTypes()}
        {TheBookConfersTypesAtBind()}
        {ATypeDrawsThroughALayerOrItsNote()}
        {AFaceIsASubclassOfAType()}
        {AFamilyRegulatesByExpression()}
        {TheGaps3()}
        {ATypeCannotChangeWhatItsWritingWrites()}
        {ATypeCannotGiveItsWritingAMember()}
        {TwoLooksOnOneElementResolveByOrder()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
