import { Content, Paragraph, Section } from '@dna-platform/public';
import { Fold } from './1.4-on-parts~code.tsx';
import { Appendix } from './2.4.1-on-appendices~code.tsx';

export const appendix = (
    <Section>
        <Appendix />
        <Fold>Appendix</Fold>
        <Paragraph>
            <Content>$[[ ./The Tools of This Book ]]</Content>
        </Paragraph>
    </Section>
);
