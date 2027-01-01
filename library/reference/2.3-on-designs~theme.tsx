import { css, RuleSet } from 'styled-components';
import { $ } from '@dna-platform/chemistry';
import { $Theme } from './3.2-on-themes~code.tsx';

export class $DesignTheme extends $Theme {
    protected override parts(): RuleSet[] {
        return [...super.parts(), this.viewer(), this.hierarchy()];
    }

    protected viewer(): RuleSet {
        return css`
            .pd-viewer { --width: 1536; --height: 864; --bezel: 14; --chin: 14; --radius: 14; --screen-radius: 3; --base: 18; --overhang: 64; --frame: color-mix(in oklch, var(--night) 84%, var(--glow)); --frame-line: color-mix(in oklch, var(--glow) 55%, transparent); }
            .pd-design.pa-tablet-device .pd-viewer, .pd-viewer .pd-preview.pd-tablet { --width: 820; --height: 1180; --bezel: 26; --chin: 26; --radius: 46; --screen-radius: 18; --base: 0; --overhang: 0; }
            .pd-design.pa-phone-device .pd-viewer, .pd-viewer .pd-preview.pd-phone { --width: 390; --height: 844; --bezel: 16; --chin: 16; --radius: 58; --screen-radius: 44; --base: 0; --overhang: 0; }
            .pd-viewer .pd-preview.pd-screen-preview { --width: 398; --height: 224; --bezel: 12; --chin: 12; --radius: 10; --screen-radius: 2; --base: 26; --overhang: 0; }
            .pd-viewer .pd-preview.pd-desktop { --width: 1536; --height: 864; --bezel: 14; --chin: 14; --radius: 14; --screen-radius: 3; --base: 18; --overhang: 64; }
            .pd-viewer .pd-stage, .pd-viewer .pd-preview { --drawn-width: calc(var(--width) + 2 * var(--bezel) + 2 * var(--overhang)); --drawn-height: calc(var(--height) + var(--bezel) + var(--chin) + var(--base)); }
            .pd-viewer .pd-stage { --s: min(tan(atan2(calc(100cqw - 4 * ${({ theme }) => theme.space}), calc(var(--drawn-width) * 1px))), tan(atan2(calc(100cqh - 4 * ${({ theme }) => theme.space}), calc(var(--drawn-height) * 1px)))); container-type: size; position: relative; overflow: hidden; min-height: 0; }
            .pd-book:not(.pa-editing) .pd-viewer .pd-stage { height: 70vh; }
            .pd-viewer:has(> .pd-stage) > .pd-options { position: relative; z-index: 2; box-sizing: border-box; block-size: 0; min-height: 0; padding-block: 0; align-items: flex-start; overflow: visible; }
            .pd-viewer:has(> .pd-stage) > .pd-options > * { translate: 0 8px; }
            .pd-viewer .pd-previews { --k: min(0.42, tan(atan2(calc(100cqw - 64px), 1692px))); --s: var(--k); grid-row: 1 / -1; container-type: inline-size; display: flex; flex-direction: column; align-items: center; gap: 26px; overflow: auto; min-height: 0; padding: 28px 0 40px; }
            .pd-viewer .pd-previews > .pd-screens { display: flex; flex-direction: column; align-items: center; gap: 26px; }
            .pd-viewer .pd-screen-preview .pd-lens { display: none; }
            .pd-viewer .pd-screen-preview .pd-base { border-radius: 0; background: linear-gradient(var(--frame-line), var(--frame-line)) bottom / 150px 5px no-repeat, linear-gradient(var(--frame), var(--frame)) top / 46px 100% no-repeat; outline: 0; }
            .pd-viewer .pd-screen-preview .pd-base::before { content: none; }
            .pd-viewer .pd-preview { display: flex; flex-direction: column; align-items: center; gap: 10px; }
            .pd-viewer .pd-caption { font: 400 11px/1 ${({ theme }) => theme.font}; letter-spacing: .16em; text-transform: uppercase; color: color-mix(in oklch, var(--glow) 62%, transparent); }
            .pd-viewer .pd-preview:hover .pd-caption { color: var(--glow); }
            .pd-viewer .pd-caption button.pd-canonical-interactive { margin-inline-start: 10px; vertical-align: -1px; color: ${({ theme }) => theme.dougsTiffanyBlue}; }
            .pd-viewer .pd-note { display: block; box-sizing: border-box; width: 100%; margin: 10px 0 0; padding: 8px 10px 10px; border: 0; border-inline-start: 2px solid ${({ theme }) => theme.dougsTiffanyBlue}; background: var(--note); font: 400 ${({ theme }) => theme.size}/1.45 ${({ theme }) => theme.font}; color: var(--glow); caret-color: var(--glow); white-space: pre-wrap; resize: vertical; }
            .pd-viewer .pd-frame { position: relative; flex: none; width: calc(var(--drawn-width) * var(--k) * 1px); height: calc(var(--drawn-height) * var(--k) * 1px); }
            .pd-viewer .pd-device { display: flex; flex-direction: column; align-items: center; width: calc(var(--drawn-width) * 1px); height: calc(var(--drawn-height) * 1px); }
            .pd-viewer .pd-preview .pd-device { position: absolute; inset-block-start: 0; inset-inline-start: 0; transform: scale(var(--k)); transform-origin: 0 0; }
            .pd-viewer .pd-stage .pd-device { position: absolute; inset-inline-start: 50cqw; inset-block-start: 50cqh; transform: translate(-50%, -50%) scale(var(--s)); }
            .pd-viewer .pd-body { position: relative; flex: none; width: calc((var(--width) + 2 * var(--bezel)) * 1px); height: calc((var(--height) + var(--bezel) + var(--chin)) * 1px); border-radius: calc(var(--radius) * 1px); background: var(--frame); outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-screen { position: absolute; inset-block-start: calc(var(--bezel) * 1px); inset-inline-start: calc(var(--bezel) * 1px); overflow: hidden; width: calc(var(--width) * 1px); height: calc(var(--height) * 1px); border-radius: calc(var(--screen-radius) * 1px); background: #ffffff; outline: calc(1px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-screen iframe, .pd-viewer .pd-screen img { display: block; width: 100%; height: 100%; border: 0; background: #ffffff; object-fit: cover; }
            .pd-viewer .pd-preview iframe { pointer-events: none; }
            .pd-viewer .pd-open { position: absolute; inset: 0; padding: 0; border: 0; background: none; cursor: pointer; }
            .pd-viewer .pd-open:hover { background: color-mix(in srgb, ${({ theme }) => theme.night} 7%, transparent); }
            .pd-viewer .pd-open:active { opacity: 1; background: color-mix(in srgb, ${({ theme }) => theme.night} 16%, transparent); }
            .pd-viewer .pd-preview:hover .pd-body { outline-color: ${({ theme }) => theme.dougsTiffanyBlue}; }
            .pd-viewer .pd-island { display: none; position: absolute; inset-block-start: calc((var(--bezel) + 11) * 1px); inset-inline-start: 50%; width: 110px; height: 32px; margin-inline-start: -55px; border-radius: 16px; background: var(--frame); outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-lens { position: absolute; inset-block-start: calc(var(--bezel) * 0.5px - 4px); inset-inline-start: 50%; width: 8px; height: 8px; margin-inline-start: -4px; border-radius: 50%; outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-base { position: relative; flex: none; width: 100%; height: calc(var(--base) * 1px); border-radius: 0 0 calc(var(--base) * 2px) calc(var(--base) * 2px) / 0 0 calc(var(--base) * 1px) calc(var(--base) * 1px); background: var(--frame); outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-base::before { content: ''; position: absolute; inset-block-start: 0; inset-inline-start: 50%; width: 220px; height: 40%; margin-inline-start: -110px; border-radius: 0 0 10px 10px; background: color-mix(in oklch, var(--glow) 20%, transparent); }
            .pd-design.pa-phone-device .pd-stage .pd-island, .pd-viewer .pd-preview.pd-phone .pd-island { display: block; }
            .pd-design.pa-phone-device .pd-stage .pd-lens, .pd-viewer .pd-preview.pd-phone .pd-lens { display: none; }
            .pd-design.pa-phone-device .pd-stage .pd-base, .pd-design.pa-tablet-device .pd-stage .pd-base, .pd-viewer .pd-preview.pd-phone .pd-base, .pd-viewer .pd-preview.pd-tablet .pd-base { display: none; }
            .pd-preview-figure { container-type: inline-size; display: flex; flex-direction: column; align-items: center; margin-block: ${({ theme }) => theme.space}; padding: 4px 18px 14px; background: var(--night); color: var(--glow); }
            .pd-preview-figure > .pd-preview { --k: min(tan(atan2(290px, calc(var(--drawn-height) * 1px))), tan(atan2(calc(100cqw - 20px), calc(var(--drawn-width) * 1px)))); --s: var(--k); }
            .pd-preview-figure > .pd-caption { margin: 12px auto 0; text-align: center; text-transform: none; letter-spacing: normal; font: italic 13px/18px ${({ theme }) => theme.font}; color: color-mix(in oklch, var(--glow) 72%, var(--night)); }
            .pd-figure.pd-preview-figure.pa-folded > .pd-caption { display: block; margin: 0; line-height: 26px; }
            @media not all and (max-width: ${({ theme }) => theme.narrowWidth}) {
                .pa-presentation .pa-slide:not(.pa-open) > .pd-preview-figure iframe { display: none; }
                .pa-presentation .pa-slide > .pd-figure.pd-preview-figure { margin-block-start: -36px; }
                .pa-presentation .pa-slide > .pd-figure.pd-preview-figure:not(.pa-folded) { min-height: ${({ theme }) => theme.depth}; padding-block-start: 40px; }
                .pa-presentation .pa-slide > .pd-figure.pd-preview-figure.pa-folded > .pd-caption { visibility: hidden; }
                @container presentation (max-width: 540px) {
                    .pa-presentation .pa-slide > .pd-figure.pd-preview-figure:not(.pa-folded) { min-height: calc(${({ theme }) => theme.depth} + 18px); }
                }
            }
            .pd-design.pa-design-alone .pd-viewer .pd-stage { container-type: normal; }
            .pd-design.pa-design-alone .pd-viewer .pd-device { position: static; transform: none; }
            .pd-design.pa-design-alone .pd-viewer .pd-screen iframe, .pd-design.pa-design-alone .pd-viewer .pd-screen img { position: fixed; inset: 0; z-index: 50; width: 100vw; height: 100vh; }
        `;
    }

    protected hierarchy(): RuleSet {
        return css`
            .pd-hierarchy { --card-ink: var(--glow); --card-dim: var(--dim); --card-rule: color-mix(in oklch, var(--glow) 18%, transparent); --card-new: var(--string); --card-said: var(--name); --card-note: var(--note); display: block; padding: 10px 14px 12px 6px; background: var(--night); margin-block: ${({ theme }) => theme.space}; font: 400 12.5px/20px ${({ theme }) => theme.codeFont}; color: var(--card-ink); }
            .pd-listing .pd-hierarchy { margin: 0; padding: 10px 14px 14px 6px; background: none; }
            .pd-hierarchy .pd-card { margin: 0; padding: 0; }
            .pd-hierarchy .pd-card-head { display: flex; align-items: center; gap: 6px; min-height: 24px; border-radius: 3px; }
            .pd-hierarchy .pd-card-head:hover { background: color-mix(in oklch, var(--glow) 5%, transparent); }
            .pd-hierarchy .pd-fold { flex: none; width: 14px; height: 24px; padding: 0; border: 0; background: none; color: var(--card-dim); cursor: pointer; }
            .pd-hierarchy .pd-fold::before { content: ''; display: inline-block; box-sizing: border-box; width: 6px; height: 6px; margin-bottom: 3px; border: solid currentColor; border-width: 0 1.2px 1.2px 0; transform: rotate(45deg); }
            .pd-hierarchy .pd-fold[aria-expanded='false']::before { margin: 0 2px 0 0; transform: rotate(-45deg); }
            .pd-hierarchy .pd-fold:disabled { visibility: hidden; }
            .pd-hierarchy .pd-fold:hover { color: var(--card-ink); }
            .pd-hierarchy .pd-class { padding: 0 4px; border: 0; background: none; font: inherit; font-weight: 500; color: inherit; cursor: pointer; }
            .pd-hierarchy .pd-class[aria-pressed='true'] { background: color-mix(in srgb, ${({ theme }) => theme.dougsTiffanyBlue} 24%, transparent); }
            .pd-hierarchy .pd-base { color: color-mix(in oklch, var(--card-said) 70%, var(--night)); white-space: nowrap; }
            .pd-hierarchy .pd-remark { color: var(--card-dim); white-space: nowrap; }
            .pd-hierarchy .pd-remark { font: italic 400 12px/1 ${({ theme }) => theme.font}; }
            .pd-hierarchy .pd-card.pd-planned > .pd-card-head .pd-class { color: var(--card-new); font-style: italic; }
            .pd-hierarchy .pd-card.pd-struck > .pd-card-head .pd-class { text-decoration: line-through; color: var(--card-dim); }
            .pd-hierarchy .pd-members { display: none; margin: 0 0 4px 18px; padding: 2px 0 2px 10px; border-inline-start: 1px solid var(--card-rule); }
            .pd-hierarchy .pd-card.pd-shown > .pd-members, .pd-book.pa-detailed .pd-hierarchy .pd-members { display: block; }
            .pd-hierarchy .pd-member { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 11.5px; line-height: 18px; }
            .pd-hierarchy .pd-member.pd-protected { color: var(--card-dim); }
            .pd-hierarchy .pd-member.pd-planned { color: var(--card-new); font-style: italic; }
            .pd-hierarchy .pd-says { display: block; font: italic 12px/18px ${({ theme }) => theme.font}; color: var(--card-said); }
            .pd-hierarchy .pd-children { margin-inline-start: 7px; padding-inline-start: 11px; border-inline-start: 1px solid var(--card-rule); }
            .pd-hierarchy .pd-card.pd-folded > .pd-children { display: none; }
            .pd-hierarchy .pd-canonical-interactive { flex: none; margin-inline-start: 4px; color: ${({ theme }) => theme.dougsTiffanyBlue}; opacity: 0; transition: opacity .15s ease; }
            .pd-hierarchy .pd-card-head:hover > .pd-canonical-interactive, .pd-hierarchy .pd-canonical-interactive:focus-visible, .pd-hierarchy .pd-card.pd-noted > .pd-card-head > .pd-canonical-interactive, .pd-hierarchy .pd-canonical-interactive[aria-pressed='true'] { opacity: 1; }
            .pd-hierarchy .pd-card.pd-noted > .pd-card-head > .pd-canonical-interactive { color: ${({ theme }) => theme.dougsTiffanyBlue}; }
            .pd-hierarchy .pd-note { display: block; box-sizing: border-box; width: calc(100% - 18px); margin: 2px 0 6px 18px; padding: 4px 10px; border: 0; border-inline-start: 2px solid ${({ theme }) => theme.dougsTiffanyBlue}; background: var(--card-note); font: 400 ${({ theme }) => theme.size}/1.45 ${({ theme }) => theme.font}; color: var(--card-ink); white-space: pre-wrap; }
            .pd-hierarchy textarea.pd-note { field-sizing: content; min-height: 3lh; overflow: hidden; outline: 0; resize: none; }
        `;
    }
}

export const DesignTheme = $($DesignTheme);
