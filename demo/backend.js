// Stando's demo: a stand-in for its database, inside the visitor's own browser.
// Every person, course, card and record here is invented. The app's own files run
// unchanged against it (demo.js loads them), nothing is ever sent anywhere, and
// "Start again" brings the first sample back. No library and no build step.
(() => {
    'use strict';

    // --- What the demo keeps, apart from the real Stando on the same website ---
    const PREFIX = 'stando-demo:';
    const VERSION = '1';
    const MAX_AGE = 3 * 24 * 3600 * 1000; // The sample's dates follow today, so an old one is made afresh.
    const memory = new Map();
    const disk = (() => {
        try {
            const s = window.localStorage;
            s.setItem(PREFIX + 'try', '1');
            s.removeItem(PREFIX + 'try');
            return s;
        } catch {
            return { getItem: k => (memory.has(k) ? memory.get(k) : null), setItem: (k, v) => { memory.set(k, String(v)); }, removeItem: k => { memory.delete(k); }, key: i => [...memory.keys()][i] ?? null, get length() { return memory.size; } };
        }
    })();
    const allKeys = () => Array.from({ length: disk.length }, (_, i) => disk.key(i)).filter(k => k && k.startsWith(PREFIX));

    // The app sees a localStorage of its own: the same calls, every key under the demo's prefix.
    const APP = PREFIX + 'app:';
    const appKeys = () => allKeys().filter(k => k.startsWith(APP)).map(k => k.slice(APP.length));
    const api = {
        getItem: k => disk.getItem(APP + k),
        setItem: (k, v) => { disk.setItem(APP + k, String(v)); },
        removeItem: k => { disk.removeItem(APP + k); },
        clear: () => appKeys().forEach(k => disk.removeItem(APP + k)),
        key: i => appKeys()[i] ?? null
    };
    const storage = new Proxy({}, {
        get: (_, k) => (k === 'length' ? appKeys().length : k in api ? api[k] : typeof k === 'string' ? api.getItem(k) ?? undefined : undefined),
        set: (_, k, v) => { api.setItem(k, v); return true; },
        deleteProperty: (_, k) => { api.removeItem(k); return true; },
        has: (_, k) => typeof k === 'string' && api.getItem(k) !== null,
        ownKeys: () => appKeys(),
        getOwnPropertyDescriptor: (_, k) => (typeof k === 'string' && api.getItem(k) !== null ? { value: api.getItem(k), enumerable: true, configurable: true, writable: true } : undefined)
    });
    Object.defineProperty(window, 'localStorage', { value: storage, configurable: true });

    // Changes made in another tab reach the app under its own names, and the real app's never do.
    const listen = window.addEventListener.bind(window);
    window.addEventListener = (type, fn, options) => {
        if (type !== 'storage') return listen(type, fn, options);
        return listen(type, event => {
            if (!event.key?.startsWith(APP)) return;
            fn({ key: event.key.slice(APP.length), newValue: event.newValue, oldValue: event.oldValue });
        }, options);
    };

    // --- The people a visitor can be ---
    const at = name => name.toLowerCase().normalize('NFD').replace(/[^a-z ]/g, '').replace(/ /g, '.') + '@university.edu';
    const slug = name => name.toLowerCase().normalize('NFD').replace(/[^a-z ]/g, '').replace(/ /g, '-');
    const here = new URL('./', document.currentScript.src);
    const face = name => new URL(`faces/${slug(name)}.svg`, here).href;
    const LECTURER = 'Bredli Plaku', ADMIN = 'Kejsi Zefi', STUDENT = 'Eriselda Plaku', ASSISTANT = 'Braian Peza';
    const PEOPLE = {
        lecturer: { name: LECTURER, email: at(LECTURER), role: 'Lecturer', label: 'Lecturer', does: 'Scan cards, correct records, approve requests, export to Excel' },
        student: { name: STUDENT, email: at(STUDENT), role: '', label: 'Student', does: 'See your attendance, register a card, ask for an excused absence' },
        assistant: { name: ASSISTANT, email: at(ASSISTANT), role: 'Assistant', label: 'Teaching assistant', does: 'Scan and add records in one course' },
        admin: { name: ADMIN, email: at(ADMIN), role: 'Global', label: 'Administrator', does: 'Everything: students, cards, staff, courses and programmes' }
    };

    // --- Cards: a UID as a reader gives it, and the Card ID Stando works out from it ---
    const hex = n => n.toString(16).padStart(2, '0');
    const uidOf = n => { const b = [(n * 37 + 0x31) & 255, (n * 91 + 0x5c) & 255, (n * 53 + 0x17) & 255]; return [...b, b[0] ^ b[1] ^ b[2]].map(hex).join(':'); };
    const cardId = uid => { const p = uid.split(':'); return String(parseInt(p[2] + p[1] + p[0], 16)); };
    const DEVICE = '5a1c0de0-0000-4000-8000-000000000001'; // This browser, as the lecture hall's own tablet
    const LECTURER_CARD = uidOf(101), ADMIN_CARD = uidOf(102), ASSISTANT_CARD = uidOf(2), NEW_CARD = uidOf(77);

    // --- The sample itself, made on the day it is first opened ---
    const day = 24 * 3600 * 1000;
    const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    function sample() {
        const today = new Date(); today.setHours(0, 0, 0, 0);
        const monday = new Date(today); monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
        const plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
        const first = plus(monday, -70), last = plus(monday, 7 * 6 - 3);

        const programmes = [
            { id: 1, code: 'ENG', name: 'Engineering', archived: false },
            { id: 2, code: 'BUS', name: 'Business', archived: false },
            { id: 3, code: 'NUR', name: 'Nursing', archived: false }
        ];
        const NAMES = [[STUDENT, 1], [ASSISTANT, 1], ['Entela Bulgareci', 2], ['Edmond Plaku', 1], ['Stela Lika', 3], ['Alma Pojani', 1], ['Katjana Bejko', 2], ['Marsed Lazri', 1],
            ['Anisa Ceka', 3], ['Vilma Cani', 2], ['Injacio Guri', 1], ['Gerard Dedja', 1], ['Çuko Aliaj', 2], ['Deni Spahiu', 3], ['Hamide Doda', 3], ['Xhudi Petrela', 1]];
        const students = NAMES.map(([name, programme], i) => ({ id: i + 1, name, email: at(name), uids: [cardId(uidOf(i + 1))], hardware_uids: [uidOf(i + 1)], programme_id: programme }));
        // One has not registered a card yet: it waits under New cards.
        Object.assign(students[15], { uids: [], hardware_uids: [] });

        const L = at(LECTURER), A = at(ADMIN);
        const course = (id, name, title, icon, theme, sections, programme_ids, weekday, hour, extra = {}) => ({
            id, name, title, icon: `fa-solid ${icon}`, theme, available_sections: sections, programme_ids, eis_id: String(1200 + id),
            start_date: iso(first), end_date: iso(last), holiday_weeks: null, holiday_start_date: null, default_hours: 2, archived: false,
            admin_emails: L, assistant_emails: '', _when: [weekday, hour], ...extra
        });
        const courses = [
            course(1, 'Calculus', 'Derivatives and Integrals', 'fa-square-root-variable', {}, 'Theory A, Theory B', [1], 0, 9, { assistant_emails: at(ASSISTANT) }),
            course(2, 'Statics', 'Forces and Equilibrium', 'fa-bridge', { primary: '#6d4c41', secondary: '#fb8c00', tertiary: '#8d6e63', accent: '#a1612f', success: '#558b2f' }, 'Theory', [1], 1, 11),
            course(3, 'C_Programming', 'Programming Basics', 'fa-code', { primary: '#00796b', secondary: '#ef6c00', tertiary: '#26a69a', accent: '#00897b', success: '#558b2f' }, 'Theory, Lab', [1, 2], 2, 13),
            course(4, 'Business', 'Introduction to Business', 'fa-briefcase', { primary: '#d84315', secondary: '#f9a825', tertiary: '#ff7043', accent: '#e64a19', success: '#558b2f' }, 'Theory', [2], 3, 10),
            course(5, 'AI', 'Artificial Intelligence', 'fa-robot', { primary: '#6a1b9a', secondary: '#ec407a', tertiary: '#8e24aa', accent: '#7b1fa2', success: '#43a047' }, 'Theory, Lab', [1, 2], 4, 9),
            course(6, 'Nursing', 'Nursing and Healthcare', 'fa-heart-pulse', { primary: '#c2185b', secondary: '#f9a825', tertiary: '#8e24aa', accent: '#d81b60', success: '#43a047' }, 'Theory, Practice', [3], 3, 14, { admin_emails: `${L}, ${A}` }),
            course(7, 'Physics', 'Physics (last year)', 'fa-atom', { primary: '#00838f', secondary: '#ef6c00', tertiary: '#26c6da', accent: '#0097a7', success: '#43a047' }, 'Theory', [1], 1, 9, { archived: true, start_date: iso(plus(first, -364)), end_date: iso(plus(last, -364)) })
        ];

        // Attendance so far: a two-hour class a week in each course, with the odd absence.
        const logs = [], missed = {};
        let n = 1;
        const add = (c, s, time, session) => logs.push({ course_name: c.name, uid: s.uids[0], timestamp: time.toISOString(), log_id: `s${n++}`, manual: false, version: 1, updated_at: time.toISOString(), updated_by: L, session });
        courses.forEach((c, k) => {
            const sections = c.available_sections.split(', '), start = c.archived ? plus(first, -364) : first;
            for (let w = 0; w < (c.archived ? 14 : 11); w++) {
                const date = plus(start, w * 7 + c._when[0]);
                if (date >= today) break;
                students.forEach((s, i) => {
                    if (!s.uids.length || (k > 2 && !c.programme_ids.includes(s.programme_id) && (i === 0 || i % 3))) return;
                    if (((i + k * 3) * 7 + w * 5) % 11 === 0 || ((i + k) * 3 + w * 13) % 17 === 0) { if (i === 0) (missed[c.name] ||= []).push(date); return; }
                    const session = sections.length === 2 && /[AB]$/.test(sections[0]) ? sections[i % 2] : sections.length === 2 && w % 2 ? sections[1] : sections[0];
                    const one = new Date(date); one.setHours(c._when[1], (i * 5 + w * 3 + k) % 9, (i * 17 + w) % 60);
                    add(c, s, one, session);
                    const two = new Date(date); two.setHours(c._when[1] + 1, (i * 3 + w) % 6, (i * 23 + w) % 60);
                    if ((i + w) % 9) add(c, s, two, session);
                });
            }
        });
        // The last class of a course before today, some weeks back: requests are about a day with a class.
        const classDay = Object.fromEntries(courses.map(({ name, _when: [weekday] }) => [name, back => { let d = plus(monday, weekday); while (d >= today) d = plus(d, -7); return plus(d, -7 * back); }]));
        courses.forEach(c => { delete c._when; });

        // Requests: some waiting, some answered.
        const slot = h => `${h}:00–${h}:50`;
        const request = (id, status, name, c, weeksAgo, hours, reason, description, extra = {}) => {
            const date = classDay[c](weeksAgo), sent = new Date(Math.min(date.getTime() + 20 * 3600 * 1000 + id * 60000, Date.now() - id * 60000));
            return { id, request_id: `r${id}`, submitted_at: sent.toISOString(), status, student_name: name, student_email: at(name), course: c, session: '', absence_date: iso(date), hours: hours.map(slot).join(', '), reason_type: reason, description, admin_notes: '', attachment_url: '', ...extra };
        };
        const absences = [
            request(1, 'Pending', STUDENT, 'Calculus', 0, [9, 10], 'Medical', 'I was ill and stayed at home.', { attachment_url: 'sample/Doctor note.svg', session: 'Theory A' }),
            request(2, 'Pending', 'Gerard Dedja', 'Statics', 0, [11, 12], 'Official', 'Appointment at the municipality.', { session: 'Theory' }),
            request(3, 'Pending', 'Alma Pojani', 'C_Programming', 0, [13], 'Conference', 'Student conference, I return for the second hour.', { attachment_url: 'sample/Invitation.svg', session: 'Lab' }),
            request(4, 'Approved', STUDENT, 'Statics', 2, [11, 12], 'Conference', 'Bridge competition.', { session: 'Theory' }),
            request(5, 'Rejected', STUDENT, 'AI', 3, [10], 'Bus', 'The bus did not come.', { admin_notes: 'Please send a photo of the ticket next time.', session: 'Theory' }),
            request(6, 'Approved', 'Hamide Doda', 'Nursing', 1, [14, 15], 'Medical', 'Dentist.', { session: 'Practice' })
        ];
        // Nobody was scanned in a class they ask to be excused from.
        absences.filter(r => r.status !== 'Approved').forEach(r => {
            const id = students.find(s => s.name === r.student_name).uids[0], hours = r.hours.match(/\d+(?=:00)/g).map(Number);
            for (let i = logs.length - 1; i >= 0; i--) { const t = new Date(logs[i].timestamp); if (logs[i].uid === id && logs[i].course_name === r.course && iso(t) === r.absence_date && hours.includes(t.getHours())) logs.splice(i, 1); }
        });
        const registrations = [
            { id: 1, name: 'Xhudi Petrela', uid: cardId(uidOf(16)), hardware_uid: uidOf(16), email: at('Xhudi Petrela'), programme_id: 1, submitted_at: new Date(Date.now() - 5 * 3600 * 1000).toISOString(), sent_by: at('Xhudi Petrela'), source: null },
            { id: 2, name: 'Ida Gjika', uid: cardId(uidOf(40)), hardware_uid: uidOf(40), email: at('Ida Gjika'), programme_id: 3, submitted_at: new Date(Date.now() - 2 * 3600 * 1000).toISOString(), sent_by: 'Stela Lika', source: 'friend' }
        ];
        const staff = [
            { id: 1, name: ADMIN, email: A, uid: ADMIN_CARD, role: 'Global', photo_url: 'face' },
            { id: 2, name: LECTURER, email: L, uid: LECTURER_CARD, role: 'Lecturer', photo_url: 'face' },
            { id: 3, name: ASSISTANT, email: at(ASSISTANT), uid: ASSISTANT_CARD, role: 'Assistant', photo_url: 'face' }
        ];
        const trusted_devices = [
            { id: 1, name: 'Lecture hall tablet', device_id: DEVICE, owner: A, registered_at: iso(first) },
            { id: 2, name: 'My phone', device_id: '5a1c0de0-0000-4000-8000-000000000002', owner: L, registered_at: iso(plus(first, 8)) }
        ];
        return { students, programmes, courses, attendance_logs: logs, deleted_logs: [], registrations, absences, staff, trusted_devices, next: 1000 };
    }

    // --- Reading and writing it: one copy for every tab of this browser ---
    let db = null, seen = '';
    function open() {
        const stamp = disk.getItem(PREFIX + 'stamp') || '';
        if (db && stamp === seen) return db;
        const [version, made] = stamp.split('|');
        if (version === VERSION && Date.now() - Number(made) < MAX_AGE) {
            try { db = JSON.parse(disk.getItem(PREFIX + 'data')); } catch { db = null; }
            if (db) { seen = stamp; return db; }
        }
        restart();
        return db;
    }
    function save() {
        const made = (seen.split('|')[1]) || Date.now();
        seen = [VERSION, made, Math.random().toString(36).slice(2, 9)].join('|');
        try {
            disk.setItem(PREFIX + 'data', JSON.stringify(db));
            disk.setItem(PREFIX + 'stamp', seen);
        } catch (error) { console.warn('The demo keeps this change only until the page closes:', error.message); }
    }
    function restart() {
        allKeys().forEach(k => disk.removeItem(k));
        db = sample();
        seen = `${VERSION}|${Date.now()}|0`;
        save();
        api.setItem('attendance_device_id', DEVICE);
    }

    // --- Who is signed in ---
    const TOKEN = 'sb-demo-auth-token';
    const person = email => {
        email = String(email || '').toLowerCase();
        const known = Object.values(PEOPLE).find(p => p.email === email);
        const s = db.staff.find(x => String(x.email).toLowerCase() === email), t = db.students.find(x => String(x.email).toLowerCase() === email);
        return email ? { email, name: s?.name || t?.name || known?.name || email, role: s?.role || '' } : null;
    };
    const me = () => { open(); try { return person(JSON.parse(api.getItem(TOKEN) || 'null')?.email); } catch { return null; } };
    const sessionNow = () => { const p = me(); return p ? { access_token: 'demo', user: { id: slug(p.name), email: p.email, user_metadata: { full_name: p.name } } } : null; };
    // Signing in: fresh for this person, wherever they were before.
    function signIn(email) {
        ['kiosk_mode', 'stando_last_activity', 'last_active_course', 'stando_view', 'stando_scan_lock'].forEach(k => api.removeItem(k));
        appKeys().filter(k => /scan_lock/.test(k)).forEach(k => api.removeItem(k));
        api.setItem(TOKEN, JSON.stringify({ email }));
        window.dispatchEvent(new Event('demo:person'));
    }

    // --- What each person may see, as the real database decides it ---
    const lists = text => String(text || '').toLowerCase().split(/[,;\s]+/).filter(Boolean);
    const teaches = (p, c) => lists(c.admin_emails).includes(p.email), assists = (p, c) => p.role === 'Assistant' && lists(c.assistant_emails).includes(p.email);
    function visible(table, row, p) {
        if (!p) return false;
        if (p.role === 'Global') return true;
        const lecturer = p.role === 'Lecturer', helper = p.role === 'Assistant', c = name => db.courses.find(x => x.name === name);
        const own = db.students.filter(s => String(s.email).toLowerCase() === p.email).flatMap(s => [...(s.uids || []), ...(s.hardware_uids || [])]);
        switch (table) {
            case 'students': return lecturer || helper || String(row.email).toLowerCase() === p.email;
            case 'staff': return lecturer || helper || String(row.email).toLowerCase() === p.email;
            case 'attendance_logs': case 'deleted_logs': { const k = c(row.course_name); return (k && (teaches(p, k) || assists(p, k))) || own.includes(row.uid); }
            case 'absences': { const k = c(row.course); return (lecturer && k && teaches(p, k)) || String(row.student_email).toLowerCase() === p.email; }
            case 'registrations': return String(row.email).toLowerCase() === p.email || String(row.sent_by).toLowerCase() === p.email;
            case 'trusted_devices': return String(row.owner).toLowerCase() === p.email;
            default: return true;
        }
    }

    // --- The questions Stando asks: tables ---
    const plain = data => (data === undefined ? null : JSON.parse(JSON.stringify(data)));
    const answer = (work, wait = 60) => new Promise(resolve => setTimeout(() => {
        try { open(); resolve({ data: plain(work()), error: null }); }
        catch (error) { resolve({ data: null, error: { message: error.message, code: error.code } }); }
    }, wait));
    class Query {
        constructor(table) { this.table = table; this.tests = []; this.act = 'select'; this.sorts = []; }
        select() { return this; }
        order(key, { ascending = true } = {}) { this.sorts.push([key, ascending]); return this; }
        range(a, b) { this.span = [a, b]; return this; }
        eq(key, value) { this.tests.push(r => String(r[key]) === String(value)); return this; }
        ilike(key, value) { this.tests.push(r => String(r[key] || '').toLowerCase() === String(value).toLowerCase()); return this; }
        in(key, list) { const set = new Set(list.map(String)); this.tests.push(r => set.has(String(r[key]))); return this; }
        insert(rows) { this.act = 'insert'; this.rows = [].concat(rows); return this; }
        update(patch) { this.act = 'update'; this.patch = patch; return this; }
        delete() { this.act = 'delete'; return this; }
        run() {
            const p = me(), all = db[this.table] ||= [];
            const clash = row => { if (this.table === 'programmes' && row.code && all.some(x => x.id !== row.id && x.code.toLowerCase() === row.code.toLowerCase())) throw Object.assign(new Error('duplicate'), { code: '23505' }); };
            if (this.act === 'insert') {
                const made = this.rows.map(r => ({ id: db.next++, ...plain(r) }));
                made.forEach(clash); all.push(...made); save(); return made;
            }
            const hit = all.filter(r => this.tests.every(t => t(r)) && visible(this.table, r, p));
            if (this.act === 'update') { hit.forEach(r => clash({ ...r, ...this.patch })); hit.forEach(r => Object.assign(r, plain(this.patch))); save(); return hit; }
            if (this.act === 'delete') { db[this.table] = all.filter(r => !hit.includes(r)); save(); return hit; }
            const out = [...hit];
            this.sorts.slice().reverse().forEach(([k, up]) => out.sort((a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * (up ? 1 : -1)));
            return this.span ? out.slice(this.span[0], this.span[1] + 1) : out;
        }
        then(ok, fail) { return answer(() => this.run()).then(ok, fail); }
    }

    // --- ... and its larger steps ---
    const cardOwner = ids => { const set = new Set(ids.flatMap(u => [String(u).toLowerCase(), cardOf(u)])); return db.staff.find(s => s.uid && (set.has(String(s.uid).toLowerCase()) || set.has(cardOf(s.uid)))); };
    const cardOf = u => (/^[\da-f]{2}(:[\da-f]{2}){3}$/i.test(u) ? cardId(String(u).toLowerCase()) : String(u).toLowerCase());
    const trusts = (device, email, classes) => db.trusted_devices.some(d => d.device_id === device && (String(d.owner).toLowerCase() === email || (classes && db.staff.some(s => s.role === 'Global' && String(s.email).toLowerCase() === String(d.owner).toLowerCase()))));
    function sync({ p_course, p_logs = [], p_tombstones = [] }) {
        const gone = new Set(p_tombstones.map(t => String(t?.id ?? t)));
        const known = new Map(db.attendance_logs.filter(l => l.course_name === p_course).map(l => [l.log_id, l])), fresh = [];
        p_logs.forEach(l => {
            if (gone.has(String(l.id))) return;
            const row = { course_name: p_course, uid: l.uid, timestamp: new Date(l.timestamp).toISOString(), log_id: l.id, manual: !!l.manual, version: l.version || 1, updated_at: new Date(l.updatedAt || Date.now()).toISOString(), updated_by: l.updatedBy || me()?.email || '', session: l.session || '' };
            const old = known.get(l.id);
            if (!old) fresh.push(row);
            else if (row.version > old.version || (row.version === old.version && row.updated_at >= old.updated_at)) Object.assign(old, row);
        });
        db.attendance_logs = db.attendance_logs.filter(l => !(l.course_name === p_course && gone.has(String(l.log_id)))).concat(fresh);
        gone.forEach(id => db.deleted_logs.push({ course_name: p_course, log_id: id, deleted_at: new Date().toISOString() }));
        save();
        return { result: 'success' };
    }
    const steps = {
        check_admin_status() {
            const p = me();
            return { isAdmin: p?.role === 'Global' || p?.role === 'Lecturer', isGlobalAdmin: p?.role === 'Global',
                courses: p?.role === 'Lecturer' ? db.courses.filter(c => teaches(p, c)).map(c => c.name) : [],
                assistantCourses: p?.role === 'Assistant' ? db.courses.filter(c => assists(p, c) && !c.archived).map(c => c.name) : [] };
        },
        staff_profiles() { const p = me(); return db.staff.filter(s => p?.role === 'Global' || String(s.email).toLowerCase() === p?.email).map(profile); },
        staff_directory: () => db.staff.map(s => ({ ...profile(s), role: s.role })),
        device_is_trusted: ({ p_device_id }) => trusts(p_device_id, me()?.email, true),
        staff_card_unlock_ready({ p_device_id }) { const p = me(); return db.staff.some(s => s.uid && String(s.email).toLowerCase() === p?.email) && trusts(p_device_id, p.email, p.role !== 'Assistant'); },
        verify_scan_unlock_card({ p_card_ids, p_course }) {
            const s = cardOwner(p_card_ids || []), c = db.courses.find(x => x.name === p_course);
            if (!s) return '';
            const p = person(s.email);
            return p.role === 'Global' || (c && (teaches(p, c) || assists(p, c))) ? p.email : '';
        },
        sync_course_logs: sync,
        sync_assistant_logs: sync,
        delete_log: ({ p_course, p_log_id }) => sync({ p_course, p_tombstones: [p_log_id] }),
        sync_students({ p_students }) {
            db.students = Object.entries(p_students || {}).map(([key, s]) => ({ id: /^\d+$/.test(key) && db.students.some(x => x.id === Number(key)) ? Number(key) : db.next++, name: s.name || '', email: s.email || '', uids: s.uids || [], hardware_uids: s.hardware_uids || [], programme_id: s.programmeId ?? s.programme_id ?? null }));
            save();
            return { result: 'success', count: db.students.length };
        },
        save_course_settings({ p }) {
            const old = db.courses.find(c => c.name === p.originalName);
            if (p.isDelete) {
                db.courses = db.courses.filter(c => c !== old);
                db.attendance_logs = db.attendance_logs.filter(l => l.course_name !== p.originalName);
                save(); return { result: 'success' };
            }
            if (db.courses.some(c => c !== old && c.name.toLowerCase() === String(p.courseName).toLowerCase())) return { result: 'error', message: 'There is already a course with this code.' };
            const row = old || { id: db.next++, icon: 'fa-solid fa-book', theme: {}, archived: false, programme_ids: [], assistant_emails: '' };
            Object.assign(row, { name: p.courseName, title: p.courseTitle ?? row.title ?? '', default_hours: Number(p.defaultHours) || 2, start_date: p.startDate || null, end_date: p.endDate || null, holiday_start_date: p.holidayStartDate || null, holiday_weeks: p.holidayWeeks || null, eis_id: p.eisId || '', available_sections: p.availableSections || '', admin_emails: p.adminEmails || '' });
            if (p.archived !== undefined) row.archived = !!p.archived;
            if (p.programmeIds) row.programme_ids = p.programmeIds.map(Number);
            if (p.assistantEmails !== undefined) row.assistant_emails = p.assistantEmails;
            if (p.icon !== undefined) row.icon = p.icon;
            if (p.theme !== undefined) row.theme = p.theme || {};
            if (!old) db.courses.push(row);
            else if (p.originalName !== p.courseName) {
                db.attendance_logs.forEach(l => { if (l.course_name === p.originalName) l.course_name = p.courseName; });
                db.absences.forEach(a => { if (a.course === p.originalName) a.course = p.courseName; });
            }
            save();
            return { result: 'success' };
        },
        delete_programme({ p_id, p_move_to }) {
            [...db.students, ...db.registrations].forEach(s => { if (s.programme_id === p_id) s.programme_id = p_move_to || null; });
            db.courses.forEach(c => { c.programme_ids = [...new Set((c.programme_ids || []).flatMap(i => (i === p_id ? (p_move_to ? [p_move_to] : []) : [i])))]; });
            db.programmes = db.programmes.filter(x => x.id !== p_id);
            save();
            return { result: 'success' };
        },
        approve_absence({ p_request_id, p_approved_hours, p_logs }) {
            const r = db.absences.find(a => a.request_id === p_request_id);
            if (!r) throw new Error('This request no longer exists.');
            Object.assign(r, { status: 'Approved', hours: p_approved_hours });
            p_logs.forEach(l => { if (!db.attendance_logs.some(x => x.log_id === l.id)) db.attendance_logs.push({ course_name: l.course, uid: l.uid, timestamp: new Date(l.timestamp).toISOString(), log_id: l.id, manual: true, version: 1, updated_at: new Date().toISOString(), updated_by: l.updatedBy, session: l.session }); });
            save();
            return { result: 'success' };
        }
    };
    const profile = s => ({ email: s.email, name: s.name || '', google_name: s.name || '', photo_url: '', custom_photo: s.photo_url === 'face' ? face(s.name) : s.photo_url || '' });

    // A card held to the reader on the sign-in page.
    function cardSignIn({ uid, deviceId }) {
        const s = cardOwner([uid]), t = db.students.find(x => [...(x.uids || []), ...(x.hardware_uids || [])].some(u => cardOf(u) === cardOf(uid)));
        const who = s || t;
        if (s && !trusts(deviceId, String(s.email).toLowerCase(), true)) return { result: 'error', message: 'This device is not trusted. Sign in and register it first.' };
        if (!who || (!s && !trusts(deviceId, String(t.email).toLowerCase(), false))) return { result: 'not_admin', ...(t ? { student: { name: t.name } } : {}) };
        return { result: 'success', token_hash: who.email, user: { email: who.email, name: who.name } };
    }

    // --- Files attached to a request: kept here, or drawn for the sample ones ---
    const files = new Map();
    const paper = title => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="600" height="800"><rect width="600" height="800" fill="#fff"/><rect x="50" y="60" width="500" height="6" fill="#c62828"/><text x="50" y="120" font-family="system-ui,sans-serif" font-size="34" font-weight="700" fill="#1f2937">${title}</text><text x="50" y="156" font-family="system-ui,sans-serif" font-size="18" fill="#6b7280">A sample document for the Stando demo</text>${Array.from({ length: 11 }, (_, i) => `<rect x="50" y="${220 + i * 38}" width="${i % 4 === 3 ? 320 : 500}" height="10" rx="5" fill="#e5e7eb"/>`).join('')}<path d="M380 700c20-40 34-30 30 0s30 6 44-22 20 30 56 8" fill="none" stroke="#1f3b73" stroke-width="4" stroke-linecap="round"/></svg>`;
    const attachments = {
        upload: async (path, file) => {
            files.set(path, file);
            if (file.size < 1.2e6) await new Promise(done => { const r = new FileReader(); r.onload = () => { try { disk.setItem(PREFIX + 'file:' + path, r.result); } catch { /* Until the page closes. */ } done(); }; r.onerror = done; r.readAsDataURL(file); });
            return { data: { path }, error: null };
        },
        createSignedUrl: async path => {
            let file = files.get(path);
            if (!file && path.startsWith('sample/')) file = new Blob([paper(path.slice(7).replace(/\.\w+$/, ''))], { type: 'image/svg+xml' });
            const kept = disk.getItem(PREFIX + 'file:' + path);
            if (!file && kept) { const [head, body] = kept.split(','); file = new Blob([Uint8Array.from(atob(body), c => c.charCodeAt(0))], { type: head.slice(5).split(';')[0] }); }
            return file ? { data: { signedUrl: URL.createObjectURL(file) }, error: null } : { data: null, error: { message: 'Not kept in the demo.' } };
        }
    };

    // --- E-mails: said, never sent ---
    const say = text => window.dispatchEvent(new CustomEvent('demo:say', { detail: text }));
    function email(body) {
        const r = db.absences.find(a => a.request_id === body.request_id), to = person(r?.student_email)?.name || body.name || 'the student';
        say({
            absence_submitted: 'Stando would now email the lecturer about this request.',
            absence_approved: `Stando would now email ${to}: approved.`,
            absence_rejected: `Stando would now email ${to}: not approved.`,
            registration_approved: `Stando would now email ${to}: your card works.`,
            registration_rejected: `Stando would now email ${to} with your message.`
        }[body.template] || 'Stando would now send an email.');
        return { result: 'success' };
    }

    window.supabase = {
        createClient: () => ({
            auth: {
                getSession: async () => ({ data: { session: sessionNow() }, error: null }),
                onAuthStateChange: () => ({ data: { subscription: { unsubscribe() { } } } }),
                signInWithOAuth: async () => { window.dispatchEvent(new Event('demo:choose')); return { data: {}, error: null }; },
                signInWithIdToken: async () => ({ data: null, error: { message: 'Not in the demo.' } }),
                signOut: async () => { api.removeItem(TOKEN); return { error: null }; },
                verifyOtp: async ({ token_hash }) => { signIn(token_hash); const session = sessionNow(); return { data: { session, user: session.user }, error: null }; }
            },
            from: table => new Query(table),
            rpc: (name, args) => answer(() => { if (!steps[name]) throw new Error(`${name} is not part of the demo.`); return steps[name](args || {}); }),
            functions: { invoke: (name, { body } = {}) => answer(() => (name === 'kiosk-login' ? cardSignIn(body) : email(body)), 220) },
            storage: { from: () => attachments }
        })
    };

    // --- The card reader: sample cards on the screen instead of real ones (demo.js draws them) ---
    const readers = new Set();
    const Native = window.NDEFReader;
    window.NDEFReader = class extends EventTarget {
        async scan({ signal } = {}) {
            if (signal?.aborted) throw new DOMException('Stopped', 'AbortError');
            readers.add(this);
            signal?.addEventListener('abort', () => { readers.delete(this); window.dispatchEvent(new Event('demo:reader')); });
            window.dispatchEvent(new Event('demo:reader'));
        }
    };
    function tap(serialNumber) {
        const event = new Event('reading');
        event.serialNumber = serialNumber;
        [...readers].forEach(r => { r.dispatchEvent(event); r.onreading?.(event); });
    }
    // An Android phone with NFC can read the visitor's own cards too, once they ask for it.
    let phone = null;
    async function usePhoneReader() {
        if (phone) return;
        phone = new Native();
        phone.onreading = e => tap(e.serialNumber);
        try { await phone.scan(); } catch (error) { phone = null; throw error; }
    }

    // A fingerprint is accepted at once: a demo leaves no passkey on anybody's device.
    const finger = { create: async () => { say('Your fingerprint, face or PIN would be asked for here.'); return { rawId: crypto.getRandomValues(new Uint8Array(16)).buffer }; }, get: async () => { const d = new Uint8Array(37); d[32] = 5; return { response: { authenticatorData: d.buffer } }; } };
    try { Object.defineProperty(navigator, 'credentials', { value: finger, configurable: true }); } catch { /* The real one stays. */ }
    window.PublicKeyCredential = { isUserVerifyingPlatformAuthenticatorAvailable: async () => true };

    window.StandoDemo = {
        PEOPLE, face, me, signIn, restart, tap, say, usePhoneReader, hasNative: !!Native,
        reading: () => readers.size > 0,
        // The cards to try: the one that unlocks first, then the students', then one nobody has registered.
        cards() {
            open();
            const p = me(), own = p?.role === 'Global' ? ADMIN : p?.role === 'Assistant' ? ASSISTANT : LECTURER;
            const staff = db.staff.find(s => s.name === own && s.uid);
            return [
                ...(staff ? [{ name: staff.name, uid: staff.uid, kind: 'staff' }] : []),
                ...db.students.filter(s => s.hardware_uids?.length && !cardOwner(s.hardware_uids)).map(s => ({ name: s.name, uid: s.hardware_uids[0], kind: 'student' })),
                { name: 'New card', uid: NEW_CARD, kind: 'unknown' }
            ];
        },
        // What "Add to system" hands over, for the sample system's page.
        handOver: text => disk.setItem(PREFIX + 'handover', text),
        handedOver: () => disk.getItem(PREFIX + 'handover'),
        students: () => open().students
    };

    open();
    if (!api.getItem('attendance_device_id')) api.setItem('attendance_device_id', DEVICE);
    const asked = new URLSearchParams(location.search).get('as');
    if (asked && PEOPLE[asked]) {
        if (me()?.email !== PEOPLE[asked].email) signIn(PEOPLE[asked].email);
        history.replaceState(null, '', location.pathname + location.hash);
    }
})();
