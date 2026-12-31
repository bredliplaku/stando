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

        // The app's own scripts, in its order. The database's library, Google's sign-in, the cat
        // and the holidays stay out.
        window.STANDO_PAGE = { lecturer: null, holidays: false };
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
    const roleOf = p => Object.values(demo.PEOPLE).find(x => x.email === p?.email)?.label || (p?.role === 'Lecturer' ? 'Lecturer' : 'Student');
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
            <div class="demo-people">${Object.entries(demo.PEOPLE).map(([k, p]) => `<button type="button" data-as="${k}" class="${p.email === mine ? 'on' : ''}"><img src="${demo.face(p.name)}" alt=""><span><b>${p.label}</b><small>${p.does}</small></span></button>`).join('')}</div>`, 'Try Stando');
        document.querySelectorAll('.demo-people button').forEach(b => { b.onclick = () => { demo.signIn(demo.PEOPLE[b.dataset.as].email); leave(); }; });
    }
    function ask(title, text, yes, then) {
        const shut = sheet(`<h2>${title}</h2><p>${text}</p><div class="demo-choice"><button type="button" class="demo-yes">${yes}</button><button type="button" data-shut>Cancel</button></div>`, title);
        document.querySelector('.demo-yes').onclick = () => { shut(); then(); };
    }

    // --- The sample cards, while something in Stando waits for one ---
    // A pile for each kind, saying what it does here: the students' (the top card is used, then
    // the next student's comes up), one nobody has registered, and the lecturer's own. A card is
    // dragged onto the phone and dropped, or tapped, and goes there by itself.
    let closed = false, turn = 0, real = false, drag = null, dragged = false, late = false;
    function piles() {
        const p = demo.me(), cards = demo.cards(), kind = k => cards.filter(c => c.kind === k), students = kind('student');
        const fresh = { key: 'unknown', cards: kind('unknown'), does: 'Not registered' };
        // A student scans here only to register a new card.
        if (p && p.role !== 'Lecturer') return [{ ...fresh, does: 'Yours to register' }];
        return [
            { key: 'student', cards: students.map((_, i) => students[(turn + i) % students.length]).slice(0, 3), does: p ? 'Marks present' : 'Says hello' },
            fresh,
            { key: 'staff', cards: kind('staff'), does: !p ? 'Signs in' : document.getElementById('scan-lock') ? 'Unlocks' : 'Locks' }
        ].filter(pile => pile.cards.length);
    }
    const TYPE = { student: 'Student ID', staff: 'Staff ID', unknown: 'No name' };
    const cardHtml = c => `<span class="demo-card ${c.kind}">${c.kind === 'unknown' ? '<i>?</i>' : `<img src="${demo.face(c.name)}" alt="">`}<span><b>${esc(c.name)}</b><small>${TYPE[c.kind]}</small></span></span>`;
    // Where a card is held: the phone Stando draws while it waits, or the middle of the screen while it shows a name.
    function reader() {
        const seen = e => e.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ?? true;
        const phone = [...document.querySelectorAll('.card-tap .tap-phone')].filter(seen).map(e => e.getBoundingClientRect()).find(r => r.width && r.top < innerHeight && r.bottom > 0);
        if (phone) return phone;
        const top = document.getElementById('demo-cards')?.getBoundingClientRect().top ?? innerHeight, h = Math.min(190, top * .4), w = h * .58;
        return new DOMRect((innerWidth - w) / 2, (top - h) / 2, w, h);
    }
    const layer = el => { (document.fullscreenElement || document.body).append(el); return el; };
    const place = (el, r, by = 0) => Object.assign(el.style, { left: `${r.left - by}px`, top: `${r.top - by}px`, width: `${r.width + 2 * by}px`, height: `${r.height + 2 * by}px` });
    // The card itself, taken off its pile.
    function lift(card) {
        const ghost = card.cloneNode(true);
        ghost.classList.add('demo-held');
        place(ghost, card.getBoundingClientRect());
        card.classList.add('lifted');
        return layer(ghost);
    }
    // It goes to the phone and is read as it lands; its pile has already moved on.
    function use(pile, ghost) {
        const { uid, key } = pile.dataset, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!still) {
            ghost ||= lift(pile.querySelector('.demo-card:last-child'));
            const to = reader(), x = to.left + to.width / 2 - parseFloat(ghost.style.left) - parseFloat(ghost.style.width) / 2, y = to.top + to.height / 2 - parseFloat(ghost.style.top) - parseFloat(ghost.style.height) / 2;
            ghost.animate([{ transform: ghost.style.transform || 'none' }, { transform: `translate(${x}px, ${y}px) rotate(-10deg)`, opacity: 1, offset: .6 }, { transform: `translate(${x}px, ${y}px) rotate(-10deg) scale(.86)`, opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.3, .6, .35, 1)', fill: 'forwards' });
            setTimeout(() => ghost.remove(), 580);
        } else ghost?.remove();
        setTimeout(() => demo.tap(uid), still ? 0 : 330);
        if (key === 'student') turn++;
        tray();
    }
    function grab(pile, down) {
        dragged = false;
        if (down.button || drag) return;
        const panel = document.getElementById('demo-cards'), hint = panel.querySelector('.demo-head > span'), card = pile.querySelector('.demo-card:last-child'), spot = make('<div class="demo-spot"></div>');
        let ghost = null;
        drag = pile;
        pile.setPointerCapture(down.pointerId);
        const over = e => e.clientY < panel.getBoundingClientRect().top;
        const move = e => {
            const x = e.clientX - down.clientX, y = e.clientY - down.clientY;
            if (!ghost) {
                if (Math.hypot(x, y) < 7) return;
                dragged = true;
                ghost = lift(card);
                place(spot, reader(), 9);
                layer(spot);
                hint.textContent = 'Drop it on the phone';
            }
            ghost.style.transform = `translate(${x}px, ${y}px) rotate(-5deg) scale(1.05)`;
            spot.classList.toggle('on', over(e));
        };
        const end = e => {
            ['pointermove', 'pointerup', 'pointercancel'].forEach(type => pile.removeEventListener(type, type === 'pointermove' ? move : end));
            drag = null;
            spot.remove();
            if (!ghost) { if (late) setTimeout(tray, 60); return; } // A tap: the click follows.
            if (e.type === 'pointerup' && over(e) && demo.reading()) { use(pile, ghost); return; }
            // Let go over the pile: it goes back.
            ghost.animate([{ transform: ghost.style.transform }, { transform: 'none' }], { duration: 180, easing: 'ease-out', fill: 'forwards' });
            setTimeout(() => { ghost.remove(); tray(); }, 180);
        };
        pile.addEventListener('pointermove', move);
        pile.addEventListener('pointerup', end);
        pile.addEventListener('pointercancel', end);
    }
    function tray() {
        if (drag) { late = true; return; } // Drawn again once the card is let go.
        late = false;
        let el = document.getElementById('demo-cards');
        const on = demo.reading();
        document.documentElement.classList.toggle('demo-tray', on && !closed);
        if (!on) { el?.remove(); return; }
        if (!el) {
            el = make('<div id="demo-cards" role="region" aria-label="Sample cards"></div>');
            document.body.append(el);
        }
        const focused = el.contains(document.activeElement) ? document.activeElement.dataset.key : null, list = piles();
        el.classList.toggle('closed', closed);
        el.innerHTML = `<div class="demo-head"><b>Demo</b><span>${closed ? 'Sample cards' : list.length > 1 ? 'Drag or tap a card' : 'Drag or tap your card'}</span>${demo.hasNative && !real && !closed ? '<button type="button" class="demo-real" data-key="real" title="Use a real card, with this phone\'s NFC">Real card</button>' : ''}<button type="button" class="demo-fold" data-key="fold" aria-expanded="${!closed}" aria-label="${closed ? 'Show' : 'Hide'} the sample cards">${icon.down}</button></div>
            ${closed ? '' : `<div class="demo-piles">${list.map(({ key, cards, does }) => `<button type="button" class="demo-pile" data-key="${key}" data-uid="${cards[0].uid}" aria-label="${esc(cards[0].name)}, ${TYPE[key]}: ${does}"><span class="demo-stack">${cards.map(cardHtml).reverse().join('')}</span><small>${does}</small></button>`).join('')}</div>`}`;
        el.querySelectorAll('img').forEach(i => i.addEventListener('error', () => i.replaceWith(make('<i>?</i>')), { once: true }));
        el.querySelector('.demo-fold').onclick = () => { closed = !closed; tray(); };
        // Closed, the whole pill opens it.
        el.onclick = e => { if (closed && !e.target.closest('button')) { closed = false; tray(); } };
        el.ondragstart = e => e.preventDefault();
        el.querySelectorAll('.demo-pile').forEach(b => {
            b.onpointerdown = e => grab(b, e);
            b.onclick = e => { if (!dragged || !e.detail) use(b); };
        });
        const own = el.querySelector('.demo-real');
        if (own) own.onclick = () => demo.usePhoneReader().then(() => { real = true; tray(); demo.say('Hold any NFC card to the back of your phone.'); }).catch(() => demo.say('This phone did not allow NFC.'));
        if (focused) el.querySelector(`[data-key="${focused}"]`)?.focus({ preventScroll: true });
    }
    window.addEventListener('demo:reader', () => setTimeout(tray, 0));
    // Locking and unlocking change what the staff card does. The lock screen also disables the
    // rest of the page, but the sample cards stand for real ones, so they keep working over it.
    let locked = false;
    new MutationObserver(() => {
        const now = !!document.getElementById('scan-lock'), panel = document.getElementById('demo-cards');
        if (panel?.inert) { panel.inert = false; delete panel.dataset.scanLockInert; }
        if (now !== locked) { locked = now; tray(); }
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['inert'] });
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
