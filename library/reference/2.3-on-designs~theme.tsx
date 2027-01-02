import { css, RuleSet } from 'styled-components';
import { $ } from '@dna-platform/chemistry';
import { $Theme } from './3.2-on-themes~code.tsx';

export class $DesignTheme extends $Theme {
    protected override parts(): RuleSet[] {
        return [...super.parts(), this.viewer()];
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

}

export const DesignTheme = $($DesignTheme);
