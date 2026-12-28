// Stando's demo: loads the app's own live files over the sample database (backend.js),
// with one institution's words made general, and adds the demo's bar and sample cards.
// An update to Stando reaches the demo by itself; nothing here is a copy of the app.
(() => {
    'use strict';
    const demo = window.StandoDemo, here = new URL('./', document.currentScript.src), app = new URL('../', here);

    // --- One institution's own words, made general ---
    // Each pair is looked for in the app's page and scripts. A pair that is no longer found does nothing.
    const HOURS = ['9:00–9:50', '10:00–10:50', '11:00–11:50', '12:00–12:50', '13:00–13:50', '14:00–14:50', '15:00–15:50', '16:00–16:50', '17:00–17:50', '18:00–18:50', '19:00–19:50', '20:00–20:50'];
    const WORDS = [
        [/https:\/\/eis\.epoka\.edu\.al\/courseattendance\/\$\{eisId\}\/newcl/g, new URL('system.html', here).href + '?id=${eisId}'],
        [/copyToClipboard\(JSON\.stringify\(data\)\)\.then\(/g, 'Promise.resolve(StandoDemo.handOver(JSON.stringify(data))).then('],
        [/const hoursList = \[[^\]]*\]/g, 'const hoursList = ' + JSON.stringify(HOURS)],
        [/Students marked R EX in EIS/g, 'Students marked exempt in your system'],
        [/Otherwise EIS fills/g, 'Otherwise your system fills'], [/Students in EIS/g, 'Students in your system'], [/Open EIS/g, 'Open your system'],
        [/\bto EIS\b/g, 'to your system'], [/\bEIS ID\b/g, 'System ID'], [/\bin EIS\b/g, 'in your system'],
        [/EPOKA Mail/g, 'university email'], [/>EPOKA<\/tspan>/g, '>YOUR</tspan>'], [/nsurname(00)?@epoka\.edu\.al/g, 'name@university.edu'], [/epoka\.edu\.al/g, 'university.edu'], [/\bEPOKA\b/g, 'Your'],
        [/ \(Raporti Mjekësor\)/g, ''], [/A-131 Tablet/g, 'Room 12 tablet'], [/e\.g\. CE 101/g, 'e.g. Calculus'], [/such as Civil Engineering Drawing/g, 'such as Derivatives and Integrals'],
        [/link\.click\(\);(?=\s*link\.remove)/g, "StandoDemo.say('The file that puts Stando on your own website comes with your institution\\'s Stando.');", 'js/website.js']
    ];
    const general = (text, file) => WORDS.reduce((t, [from, to, only]) => (only && only !== file ? t : t.replace(from, () => to)), text);

    const fetchText = async path => {
        const response = await fetch(new URL(path, app), { credentials: 'omit', cache: 'no-cache' });
        if (!response.ok) throw new Error(`${path}: ${response.status}`);
        return response.text();
    };
    const run = (code, name) => { const s = document.createElement('script'); s.textContent = `${code}\n//# sourceURL=${name}`; document.head.appendChild(s); };
    const loadFrom = src => new Promise((done, fail) => { const s = document.createElement('script'); s.src = src; s.async = false; s.onload = done; s.onerror = () => fail(new Error(`${src} is unavailable`)); document.head.appendChild(s); });

    async function mount() {
        const [html] = await Promise.all([fetchText('index.html'), document.readyState === 'loading' ? new Promise(ok => document.addEventListener('DOMContentLoaded', ok, { once: true })) : null]);
        const page = new DOMParser().parseFromString(general(html), 'text/html');
        const scripts = [...page.querySelectorAll('script')].map(s => ({ src: s.getAttribute('src'), code: s.textContent }));
        page.querySelectorAll('script, base, link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="manifest"], link[rel*="connect"], link[rel="dns-prefetch"], #cat-companion').forEach(n => n.remove());
        page.querySelectorAll('[src], link[href], video[poster]').forEach(n => ['src', 'href', 'poster'].forEach(a => { if (n.hasAttribute(a) && !/^(#|data:)/.test(n.getAttribute(a))) n.setAttribute(a, new URL(n.getAttribute(a), app).href); }));

        const keep = [...document.head.querySelectorAll('link[rel*="icon"], meta[http-equiv], meta[property], meta[name="description"]')];
        const styles = [...page.querySelectorAll('link[rel="stylesheet"]')];
        const own = page.createElement('link');
        own.rel = 'stylesheet'; own.href = new URL('demo.css', here).href;
        page.head.append(...keep, own);
        const ready = Promise.all([...styles, own].map(link => new Promise(ok => { const t = setTimeout(ok, 8000); link.onload = link.onerror = () => { clearTimeout(t); ok(); }; })));
        document.head.replaceChildren(...page.head.childNodes);
        // What the page's own start-up scripts choose: the theme, the last course's colours and the skeleton.
        scripts.filter(s => !s.src).forEach(s => run(s.code, 'stando-startup.js'));
        await ready;
        document.body.className = page.body.className;
        document.body.replaceChildren(...page.body.childNodes);
        document.title = 'Stando demo';
        bar();

        // The app's own scripts, in its order. The database's library and Google's sign-in stay out.
        for (const { src } of scripts) {
            if (!src || /supabase|accounts\.google|cat-companion/.test(src)) continue;
            try {
                if (/^https?:/.test(src)) await loadFrom(src);
                else run(general(await fetchText(src), src), new URL(src, app).href);
            } catch (error) {
                if (!/^https?:/.test(src)) throw error;
                console.warn(error.message);
            }
        }
        // Scripts that wait for the page to finish loading have missed that moment here.
        if (!demo.me()) welcome();
        else tray();
    }

    // --- The bar on top: who you are, and starting again ---
    const make = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const icon = { down: '<svg viewBox="0 0 12 8" width="11" aria-hidden="true"><path d="M1.500 1.500 6 6l4.500-4.500" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>', again: '<svg viewBox="0 0 20 20" width="17" aria-hidden="true"><path d="M4 10a6 6 0 1 0 2-4.500M6 2v4h4" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>', close: '<svg viewBox="0 0 14 14" width="14" aria-hidden="true"><path d="m2 2 10 10M12 2 2 12" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg>' };
    const roleOf = p => Object.values(demo.PEOPLE).find(x => x.email === p?.email)?.label || (p ? { Global: 'Administrator', Lecturer: 'Lecturer', Assistant: 'Teaching assistant' }[p.role] || 'Student' : '');
    function bar() {
        const el = make(`<div id="demo-bar" role="region" aria-label="Demo"><b>Demo</b><span class="demo-note">Sample data, nothing is real</span><button type="button" class="demo-who"></button><button type="button" class="demo-again" title="Start again with fresh sample data">${icon.again}<span>Start again</span></button></div>`);
        document.body.prepend(el);
        const who = el.querySelector('.demo-who');
        const show = () => { const p = demo.me(); who.innerHTML = p ? `<img src="${demo.face(p.name)}" alt=""><span>${esc(roleOf(p))}</span>${icon.down}` : `<span>Choose who to be</span>${icon.down}`; };
        show();
        who.querySelector('img')?.addEventListener('error', e => e.target.remove());
        who.onclick = welcome;
        el.querySelector('.demo-again').onclick = again;
        window.addEventListener('demo:person', () => { show(); tray(); });
    }
    function again() {
        ask('Start again?', 'Everything you changed in this demo is undone, and the sample is new again.', 'Start again', () => {
            const p = demo.me();
            demo.restart();
            if (p && Object.values(demo.PEOPLE).some(x => x.email === p.email)) demo.signIn(p.email);
            leave();
        });
    }
    // The app asks before a page with unsaved records closes; the demo's own buttons do not need that.
    const leave = () => { window.addEventListener('beforeunload', e => e.stopImmediatePropagation(), { capture: true }); history.replaceState(null, '', location.pathname); location.reload(); };

    // --- Who to be ---
    function sheet(html, label) {
        document.querySelector('.demo-back')?.remove();
        const el = make(`<div class="demo-back"><div class="demo-sheet" role="dialog" aria-modal="true" aria-label="${label}">${html}</div></div>`);
        const before = document.activeElement, shut = () => { el.remove(); before?.focus?.({ preventScroll: true }); document.removeEventListener('keydown', key, true); };
        const key = e => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } };
        document.addEventListener('keydown', key, true);
        el.addEventListener('pointerdown', e => { if (e.target === el) shut(); });
        el.querySelectorAll('[data-shut]').forEach(b => { b.onclick = shut; });
        (document.fullscreenElement || document.body).append(el);
        el.querySelector('button:not(.demo-x)')?.focus({ preventScroll: true });
        return shut;
    }
    function welcome() {
        const mine = demo.me()?.email;
        sheet(`
            <button type="button" class="demo-x" data-shut aria-label="Close">${icon.close}</button>
            <h2>Try Stando</h2>
            <p>Smart tap attendance for schools and universities. The people and records are invented, so change anything you like. It all stays in this browser.</p>
            <div class="demo-people">${Object.entries(demo.PEOPLE).map(([k, p]) => `<button type="button" data-as="${k}" class="${p.email === mine ? 'on' : ''}"><img src="${demo.face(p.name)}" alt=""><span><b>${p.label}</b><small>${p.does}</small></span></button>`).join('')}</div>
            <div class="demo-made"><img src="${new URL('flag-albania.svg', here)}" alt=""><span>Made in Albania</span><img class="bp" src="${new URL('bp.png', here)}" alt="BP"><a href="mailto:bredliplaku@gmail.com?subject=Stando">bredliplaku@gmail.com</a></div>`, 'Try Stando');
        document.querySelectorAll('.demo-people button').forEach(b => { b.onclick = () => { demo.signIn(demo.PEOPLE[b.dataset.as].email); leave(); }; });
    }
    function ask(title, text, yes, then) {
        const shut = sheet(`<h2>${title}</h2><p>${text}</p><div class="demo-choice"><button type="button" class="demo-yes">${yes}</button><button type="button" data-shut>Cancel</button></div>`, title);
        document.querySelector('.demo-yes').onclick = () => { shut(); then(); };
    }

    // --- The sample cards, while something in Stando waits for one ---
    let closed = false;
    function tray() {
        let el = document.getElementById('demo-cards');
        const on = demo.reading();
        document.documentElement.classList.toggle('demo-tray', on && !closed);
        if (!on) { el?.remove(); return; }
        if (!el) {
            el = make('<div id="demo-cards"></div>');
            document.body.append(el);
        }
        el.classList.toggle('closed', closed);
        const cards = demo.cards(), staff = cards.filter(c => c.kind === 'staff');
        const card = c => `<button type="button" class="demo-card ${c.kind}" data-uid="${c.uid}">${c.kind === 'unknown' ? '<i>?</i>' : `<img src="${demo.face(c.name)}" alt="">`}<span><b>${esc(c.name)}</b><small>${c.kind === 'staff' ? 'Staff ID' : c.kind === 'unknown' ? 'Not registered' : 'Student ID'}</small></span></button>`;
        el.innerHTML = `<button type="button" class="demo-fold" aria-expanded="${!closed}"><span>${closed ? 'Sample cards' : 'Tap a sample card, as if on the reader'}</span>${icon.down}</button>
            <div class="demo-row">${[...staff, ...cards.filter(c => c.kind !== 'staff')].map(card).join('')}${demo.hasNative ? '<button type="button" class="demo-card own"><i>+</i><span><b>Your own card</b><small>Use this phone\'s NFC</small></span></button>' : ''}</div>`;
        el.querySelectorAll('img').forEach(i => i.addEventListener('error', () => i.replaceWith(make('<i>?</i>')), { once: true }));
        el.querySelector('.demo-fold').onclick = () => { closed = !closed; tray(); };
        el.querySelectorAll('.demo-card[data-uid]').forEach(b => { b.onclick = () => { b.classList.remove('tapped'); void b.offsetWidth; b.classList.add('tapped'); demo.tap(b.dataset.uid); }; });
        const own = el.querySelector('.own');
        if (own) own.onclick = () => demo.usePhoneReader().then(() => demo.say('Hold any NFC card to the back of your phone.')).catch(() => demo.say('This phone did not allow NFC.'));
    }
    window.addEventListener('demo:reader', () => setTimeout(tray, 0));
    window.addEventListener('demo:choose', welcome);
    window.addEventListener('demo:say', e => {
        document.querySelector('.demo-say')?.remove();
        const el = make(`<div class="demo-say" role="status"><b>Demo</b><span>${esc(e.detail)}</span></div>`);
        document.body.append(el);
        setTimeout(() => el.classList.add('out'), 4600); setTimeout(() => el.remove(), 5000);
    });

    mount().catch(error => {
        console.error('The demo could not load:', error);
        document.body.replaceChildren(make('<main id="demo-error" role="alert"><h1>The demo is unavailable</h1><p>Check your connection and reload the page.</p></main>'));
    });
})();
