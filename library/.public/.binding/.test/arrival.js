function arrive(document, hash) {
    const root = document.documentElement;
    const fragment = decodeURIComponent(hash.replace(/^#/u, ''));
    if (fragment === '') return undefined;
    const hold = document.createElement('style');
    hold.textContent = '.pa-arriving .pd-pages{visibility:hidden}';
    document.head.appendChild(hold);
    root.classList.add('pa-arriving');
    const open = () => {
        root.classList.remove('pa-arriving');
        const target = document.getElementById(fragment);
        const chapter = target === null ? null : target.closest('.pd-pages .pa-page');
        if (chapter === null || chapter.classList.contains('pa-open')) return undefined;
        const layersOf = page => {
            const layers = [];
            for (let above = page.parentElement; above !== null && !above.classList.contains('pd-pages'); above = above.parentElement)
                if (above.classList.contains('pd-container')) layers.push(above);
            return layers;
        };
        for (const was of Array.from(document.querySelectorAll('.pd-pages .pa-page.pa-open'))) {
            was.classList.remove('pa-open');
            for (const layer of layersOf(was)) layer.classList.remove('pa-open');
        }
        chapter.classList.add('pa-open');
        for (const layer of layersOf(chapter)) layer.classList.add('pa-open');
        const title = chapter.querySelector('.pd-title');
        const place = title === null || title.id === '' ? fragment : title.id;
        for (const row of Array.from(document.querySelectorAll('.pd-holds .pa-entry.pa-open'))) row.classList.remove('pa-open');
        const anchor = document.querySelector(`.pd-holds a[href$="#${place}"]`);
        const row = anchor === null ? null : anchor.querySelector('.pa-entry') ?? anchor.closest('.pa-entry');
        row?.classList.add('pa-open');
        const turned = () => { if (typeof chapter.scrollIntoView === 'function') chapter.scrollIntoView(); };
        turned();
        if (document.readyState !== 'complete') document.defaultView?.addEventListener('load', turned, { once: true });
        return place;
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { open(); });
        return undefined;
    }
    return open();
}
