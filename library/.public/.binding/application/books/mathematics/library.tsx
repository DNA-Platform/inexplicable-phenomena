import { $ } from '@dna-platform/chemistry';
import { opened } from '../../opened';
import $Book from '../../../../../mathematics/.library/.book';
import { chapter as Cover } from '../../../../../mathematics/.library/.cover';
import { chapter as Synopsis } from '../../../../../mathematics/.library/.synopsis';
import { chapter as Table } from '../../../../../mathematics/.library/.table';
import { chapter as SaggioDiInterpretazioneDellaGeometriaNonEuclidea1 } from '../../../../../mathematics/.library/1-saggio-di-interpretazione-della-geometria-non-euclidea';
import { chapter as OnTheRepresentationOfALargeEvenInteger2 } from '../../../../../mathematics/.library/2-on-the-representation-of-a-large-even-integer';
import { chapter as ContinuityAndIrrationalNumbers3 } from '../../../../../mathematics/.library/3-continuity-and-irrational-numbers';
import { chapter as ArithmetizationOfMetamathematicsInAGeneralSetting4 } from '../../../../../mathematics/.library/4-arithmetization-of-metamathematics-in-a-general-setting';
import { chapter as DemonstratioNovaTheorematis5 } from '../../../../../mathematics/.library/5-demonstratio-nova-theorematis';
import { chapter as OnFormallyUndecidablePropositions6 } from '../../../../../mathematics/.library/6-on-formally-undecidable-propositions';
import { chapter as SomeProblemsOfPartitioNumerorumIii7 } from '../../../../../mathematics/.library/7-some-problems-of-partitio-numerorum-iii';
import { chapter as TheFoundationsOfGeometry8 } from '../../../../../mathematics/.library/8-the-foundations-of-geometry';
import { chapter as OnSurfacesOfConstantGaussianCurvature9 } from '../../../../../mathematics/.library/9-on-surfaces-of-constant-gaussian-curvature';
import { chapter as OutlineOfATheoryOfTruth10 } from '../../../../../mathematics/.library/10-outline-of-a-theory-of-truth';
import { chapter as SolutionOfAProblemOfLeonHenkin11 } from '../../../../../mathematics/.library/11-solution-of-a-problem-of-leon-henkin';
import { chapter as GeometricalResearchesOnTheTheoryOfParallels12 } from '../../../../../mathematics/.library/12-geometrical-researches-on-the-theory-of-parallels';
import { chapter as ExtensionsOfSomeTheoremsOfGodelAndChurch13 } from '../../../../../mathematics/.library/13-extensions-of-some-theorems-of-godel-and-church';
import { chapter as OnComputableNumbers14 } from '../../../../../mathematics/.library/14-on-computable-numbers';
import { chapter as SystemsOfLogicBasedOnOrdinals15 } from '../../../../../mathematics/.library/15-systems-of-logic-based-on-ordinals';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {SaggioDiInterpretazioneDellaGeometriaNonEuclidea1()}
        {OnTheRepresentationOfALargeEvenInteger2()}
        {ContinuityAndIrrationalNumbers3()}
        {ArithmetizationOfMetamathematicsInAGeneralSetting4()}
        {DemonstratioNovaTheorematis5()}
        {OnFormallyUndecidablePropositions6()}
        {SomeProblemsOfPartitioNumerorumIii7()}
        {TheFoundationsOfGeometry8()}
        {OnSurfacesOfConstantGaussianCurvature9()}
        {OutlineOfATheoryOfTruth10()}
        {SolutionOfAProblemOfLeonHenkin11()}
        {GeometricalResearchesOnTheTheoryOfParallels12()}
        {ExtensionsOfSomeTheoremsOfGodelAndChurch13()}
        {OnComputableNumbers14()}
        {SystemsOfLogicBasedOnOrdinals15()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
