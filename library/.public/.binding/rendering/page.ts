import type { Configuration } from '../configuration/configuration';

const escaped = (text: string): string =>
    text.replace(/[&<>"]/g, one => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[one] ?? one));

export const template = (html: string, chosen: Configuration): string => {
    const { title, icon, fonts } = chosen.rendering;
    const head = [
        icon ? `<link rel="icon" href="${icon}" />` : '',
        ...(fonts.length ? ['<link rel="preconnect" href="https://fonts.googleapis.com" />', '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />'] : []),
        ...fonts.map(url => `<link href="${url}" rel="stylesheet" />`),
    ].filter(Boolean).map(line => '    ' + line).join('\n');
    return html.replace('<title></title>', `<title>${escaped(title)}</title>${head ? '\n' + head : ''}`);
};

// A click that happens before React listens is stored and replayed. The prerendered page is visible
// as soon as the browser parses it. The script that handles clicks arrives seconds later, and React
// does not replay a click on a boundary that it had not hydrated (measured 2026-09-14, React 19.2).
// The page therefore listens from its first byte: clicks under #root are stored, and the entry
// dispatches them again after the book has mounted. The script is inline, so it runs without a request.
const kept = `<script>(function(){var k=[];function on(e){var r=document.getElementById('root');if(!r||!r.contains(e.target)||e.__replayed)return;k.push({t:e.target,type:e.type});}document.addEventListener('click',on,true);window.__replayKept=function(){document.removeEventListener('click',on,true);var q=k;k=[];q.forEach(function(one){if(!document.contains(one.t))return;var ev=new MouseEvent(one.type,{bubbles:true,cancelable:true});ev.__replayed=true;one.t.dispatchEvent(ev);});};})();</script>`;

// Every substitution uses a function as the replacement, and this is required for correctness.
//
// `String.replace` interprets `$` in a replacement string: `$&` is the matched text, `$1` is a group,
// and `$$` is a literal dollar. A page whose markup contains one of those patterns is therefore
// changed while it is inserted into the shell. Measured 2026-09-18 on Doug's library: the page of the
// library shows the source of the masthead as a code sample, that source contains `$<$Writing>`,
// which is escaped to `$&lt;`, and every `$&` in it inserted `<div id="root"></div>` into the page.
// This happened eight times on one page, and the page was still 238 kB, so its size did not show
// the error.
//
// `String.replace` does not interpret the return value of a replacement function. A function is the
// only form that is correct for arbitrary content, and the content is arbitrary: a library about
// code quotes code, and this library is about a compiler.
const into = (html: string, what: string | RegExp, said: string): string => html.replace(what, () => said);

export const page = (built: string, markup: string, styles: string, title: string, arrival: string): string =>
    into(
        into(
            into(built, /<title>[\s\S]*?<\/title>/, `<title>${escaped(title)}</title>`),
            '</head>',
            `${styles}
  ${kept}
  ${arrival}
  </head>`,
        ),
        '<div id="root"></div>',
        `<div id="root">${markup}</div>`,
    );
