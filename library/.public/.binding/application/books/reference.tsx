import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../reference/.book';
import { chapter as Cover } from '../../../../reference/.cover';
import { chapter as Synopsis } from '../../../../reference/.synopsis';
import { chapter as Table } from '../../../../reference/.table';
import { chapter as OnChapters1 } from '../../../../reference/1-on-chapters';
import { chapter as OnContents } from '../../../../reference/1.1-on-contents';
import { chapter as OnCovers } from '../../../../reference/1.2-on-covers';
import { chapter as OnNavigations } from '../../../../reference/1.3-on-navigations';
import { chapter as OnParts } from '../../../../reference/1.4-on-parts';
import { chapter as OnRunningHeads } from '../../../../reference/1.5-on-running-heads';
import { chapter as OnSynopses } from '../../../../reference/1.6-on-synopses';
import { chapter as OnMargins } from '../../../../reference/1.7-on-margins';
import { chapter as OnInteractions } from '../../../../reference/1.8-on-interactions';
import { chapter as OnSummaries } from '../../../../reference/1.9-on-summaries';
import { chapter as OnPresentations } from '../../../../reference/1.10-on-presentations';
import { chapter as OnBooks2 } from '../../../../reference/2-on-books';
import { chapter as OnAutobiographies } from '../../../../reference/2.1-on-autobiographies';
import { chapter as OnBiographies } from '../../../../reference/2.2-on-biographies';
import { chapter as OnDesigns } from '../../../../reference/2.3-on-designs';
import { chapter as OnObjectModels } from '../../../../reference/2.3.1-on-object-models';
import { chapter as OnWireframes } from '../../../../reference/2.3.2-on-wireframes';
import { chapter as OnAbstractions } from '../../../../reference/2.3.3-on-abstractions';
import { chapter as OnCodeAbstractions } from '../../../../reference/2.3.4-on-code-abstractions';
import { chapter as OnManuals } from '../../../../reference/2.4-on-manuals';
import { chapter as OnAppendices } from '../../../../reference/2.4.1-on-appendices';
import { chapter as OnContentCatalogues } from '../../../../reference/2.4.2-on-content-catalogues';
import { chapter as OnEditors } from '../../../../reference/2.4.3-on-editors';
import { chapter as OnListings } from '../../../../reference/2.4.4-on-listings';
import { chapter as OnSpecifications } from '../../../../reference/2.4.5-on-specifications';
import { chapter as OnSwitches } from '../../../../reference/2.4.6-on-switches';
import { chapter as OnAnnotationCatalogues } from '../../../../reference/2.4.7-on-annotation-catalogues';
import { chapter as OnTests } from '../../../../reference/2.4.8-on-tests';
import { chapter as OnSectionCatalogues } from '../../../../reference/2.4.9-on-section-catalogues';
import { chapter as OnIndexes } from '../../../../reference/2.4.10-on-indexes';
import { chapter as OnAssurances } from '../../../../reference/2.4.11-on-assurances';
import { chapter as OnSubjectCatalogues } from '../../../../reference/2.5-on-subject-catalogues';
import { chapter as OnSubjects } from '../../../../reference/2.6-on-subjects';
import { chapter as OnLibraries3 } from '../../../../reference/3-on-libraries';
import { chapter as OnJourneys } from '../../../../reference/3.1-on-journeys';
import { chapter as OnThemes } from '../../../../reference/3.2-on-themes';
import { chapter as OnInteractives } from '../../../../reference/3.3-on-interactives';
import { chapter as OnReferences } from '../../../../reference/3.4-on-references';
import { chapter as OnLanguages4 } from '../../../../reference/4-on-languages';
import { chapter as OnChemistry } from '../../../../reference/4.1-on-chemistry';
import { chapter as OnPublic } from '../../../../reference/4.2-on-public';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {OnChapters1()}
        {OnContents()}
        {OnCovers()}
        {OnNavigations()}
        {OnParts()}
        {OnRunningHeads()}
        {OnSynopses()}
        {OnMargins()}
        {OnInteractions()}
        {OnSummaries()}
        {OnPresentations()}
        {OnBooks2()}
        {OnAutobiographies()}
        {OnBiographies()}
        {OnDesigns()}
        {OnObjectModels()}
        {OnWireframes()}
        {OnAbstractions()}
        {OnCodeAbstractions()}
        {OnManuals()}
        {OnAppendices()}
        {OnContentCatalogues()}
        {OnEditors()}
        {OnListings()}
        {OnSpecifications()}
        {OnSwitches()}
        {OnAnnotationCatalogues()}
        {OnTests()}
        {OnSectionCatalogues()}
        {OnIndexes()}
        {OnAssurances()}
        {OnSubjectCatalogues()}
        {OnSubjects()}
        {OnLibraries3()}
        {OnJourneys()}
        {OnThemes()}
        {OnInteractives()}
        {OnReferences()}
        {OnLanguages4()}
        {OnChemistry()}
        {OnPublic()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
