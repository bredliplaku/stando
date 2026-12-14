// Stable entry point for downloaded website files. Mount Stando as a full page
// so NFC, sign-in and storage use the website the visitor actually opened.
(function () {
    'use strict';
    const entry = document.currentScript;
    if (!entry || window.STANDO_EMBEDDED) return;
    // The cat companion only on websites that ask for it; data-stando-cat="vector" or "pixel"
    // picks its drawing (without a value, Stando's own: pixel).
    const showCat = entry.hasAttribute('data-stando-cat');
    // The holidays (bredliplaku.com/js/holidays.js: at Christmas, snow, lights and the cat's
    // Santa hat), on their own, only on websites that ask for them: data-stando-holiday.
    const showHoliday = entry.hasAttribute('data-stando-holiday');
    const catStyle = entry.getAttribute('data-stando-cat');
    window.STANDO_EMBEDDED = true;
    const appBase = new URL('./', entry.src);
    const iconSelector = 'link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]';
    const hostIcons = [...document.querySelectorAll(iconSelector)].map(link => {
        const copy = link.cloneNode(true);
        copy.href = link.href;
        return copy;
    });
    if (!hostIcons.some(link => link.relList.contains('icon'))) {
        const icon = document.createElement('link');
        icon.rel = 'icon';
        icon.href = new URL('/favicon.ico', location.origin).href;
        hostIcons.push(icon);
    }

    function loadScript(source) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            for (const name of ['src', 'type', 'integrity', 'crossorigin', 'referrerpolicy']) {
                if (source.hasAttribute(name)) script.setAttribute(name, source.getAttribute(name));
            }
            script.async = false;
            const timer = setTimeout(() => finish(new Error('Script timed out: ' + script.src)), 20000);
            function finish(error) {
                clearTimeout(timer);
                script.onload = script.onerror = null;
                if (error) {
                    script.remove();
                    reject(error);
                } else resolve();
            }
            script.onload = () => finish();
            script.onerror = () => finish(new Error('Script unavailable: ' + script.src));
            document.head.appendChild(script);
        });
    }

    function waitForStyle(link) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => finish(new Error('Stylesheet timed out')), 15000);
            function finish(error) {
                clearTimeout(timer);
                link.onload = link.onerror = null;
                if (error && !link.hasAttribute('data-stando-optional')) reject(error);
                else resolve();
            }
            link.onload = () => finish();
            link.onerror = () => finish(new Error('Stylesheet unavailable'));
        });
    }

    function showError(error) {
        console.error('Stando could not load:', error);
        let notice = document.getElementById('stando-load-error');
        if (!notice) {
            notice = document.createElement('main');
            notice.id = 'stando-load-error';
            notice.setAttribute('role', 'alert');
            notice.style.cssText = 'max-width:32rem;margin:15vh auto;padding:24px;font:16px/1.5 system-ui';
            const title = document.createElement('h1');
            title.textContent = 'Stando unavailable';
            title.style.color = 'inherit';
            const detail = document.createElement('p');
            detail.textContent = 'Check your connection and try again.';
            const retry = document.createElement('button');
            retry.type = 'button';
            retry.textContent = 'Try again';
            retry.onclick = () => location.reload();
            notice.append(title, detail, retry);
            document.body.replaceChildren(notice);
        }
        notice.hidden = false;
    }

    // Choose the startup skeleton, as the startup script in index.html does (it is
    // not replayed here): signed out unless a session is stored or a Google redirect
    // is returning, otherwise the view this browser showed last.
    function markStartupView() {
        const root = document.documentElement;
        let view = 'signed-out';
        try {
            const stored = Object.keys(localStorage).some(k => k.startsWith('sb-') && k.includes('auth-token'));
            if (stored || /[?#&](code|access_token)=/.test(location.href)) {
                const last = localStorage.getItem('stando_view');
                view = ['student', 'lecturer', 'global'].includes(last) ? last : 'student';
                const header = localStorage.getItem('stando_header');
                if (header === 'titled') root.dataset.standoHeader = header;
            }
        } catch { /* Storage blocked: the sign-in skeleton. */ }
        root.dataset.standoView = view;
        // The colours of the course open last in this browser, as index.html does.
        try {
            const colours = JSON.parse(localStorage.getItem('stando_colours') || '{}');
            for (const family of ['primary', 'secondary', 'tertiary', 'accent', 'success']) {
                if (!/^#[0-9a-f]{6}$/.test(colours[family])) continue;
                root.style.setProperty('--' + family + '-main', colours[family]);
                root.classList.add('theme-' + family);
            }
        } catch { /* Stando's colours until a course opens. */ }
        // The same test as scripts.js: the browser offers Web NFC on an HTTPS page.
        if ('NDEFReader' in window && window.isSecureContext) root.dataset.standoNfc = '';
    }

    async function mount() {
        markStartupView();
        if (document.readyState === 'loading') {
            await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve, { once: true }));
        }
        const response = await fetch(new URL('index.html', appBase), {
            credentials: 'omit', cache: 'no-cache', signal: AbortSignal.timeout(15000)
        });
        if (!response.ok) throw new Error('Application unavailable');
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        if (!page.getElementById('main-container') || !page.getElementById('app-loading')) {
            throw new Error('Invalid application page');
        }

        // The holidays (marked data-stando-holiday) only on websites that ask for them.
        const scripts = [...page.querySelectorAll('script[src]')]
            .filter(source => showHoliday || !source.hasAttribute('data-stando-holiday'))
            .map(source => {
                source.setAttribute('src', new URL(source.getAttribute('src'), appBase).href);
                return source;
            });
        // The downloaded HTML already applies the initial theme. The application
        // scripts below handle startup; do not replay inline bootstrap scripts.
        page.querySelectorAll('script, base, #stando-startup-theme').forEach(node => node.remove());
        page.querySelectorAll(iconSelector).forEach(node => node.remove());
        // Remove before mounting, so the cat never flashes on websites that don't opt in.
        if (!showCat) page.getElementById('cat-companion')?.remove();
        else if (catStyle === 'vector' || catStyle === 'pixel') page.getElementById('cat-companion')?.setAttribute('data-style', catStyle);
        page.querySelectorAll('[src], link[href], video[poster]').forEach(node => {
            for (const attr of ['src', 'href', 'poster']) {
                if (node.hasAttribute(attr)) node.setAttribute(attr, new URL(node.getAttribute(attr), appBase).href);
            }
        });
        // Fragment links must stay on the host page; asset URLs above use appBase.
        page.head.append(...hostIcons);
        const themeColor = page.querySelector('meta[name="theme-color"]');
        if (themeColor) themeColor.content = document.documentElement.classList.contains('dark-mode') ? '#000000' : '#f4f4f4';
        document.documentElement.lang = page.documentElement.lang || 'en';

        const startup = document.getElementById('stando-startup-theme');
        const styles = [...page.querySelectorAll('link[rel="stylesheet"]')];
        const stylesReady = Promise.all(styles.map(waitForStyle));
        document.head.replaceChildren(...(startup ? [startup] : []), ...page.head.childNodes);
        await stylesReady;
        document.body.className = page.body.className;
        document.body.replaceChildren(...page.body.childNodes);
        startup?.remove();

        for (const source of scripts) {
            try { await loadScript(source); }
            catch (error) {
                // One Tap and icon fonts may be blocked independently of sign-in.
                if (!source.hasAttribute('data-stando-optional')) throw error;
                console.warn(error.message);
            }
        }
    }

    mount().catch(showError);
})();
