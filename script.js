const BK = [
    { t: "Atomic Habits", a: "James Clear", tag: "Productivity", c: "#2563eb", i: "fa-atom" },
    { t: "Deep Work", a: "Cal Newport", tag: "Focus", c: "#0f766e", i: "fa-brain" },
    { t: "Make It Stick", a: "Peter Brown et al.", tag: "Learning Science", c: "#9333ea", i: "fa-bolt" },
    { t: "A Mind for Numbers", a: "Barbara Oakley", tag: "Study Methods", c: "#c026d3", i: "fa-calculator" },
    { t: "How to Become a Straight-A Student", a: "Cal Newport", tag: "Academics", c: "#dc2626", i: "fa-graduation-cap" },
    { t: "Thinking, Fast and Slow", a: "Daniel Kahneman", tag: "Psychology", c: "#475569", i: "fa-yin-yang" }
];

document.getElementById('books').innerHTML = BK.map(b => `
    <div class="bk">
        <div class="bk-icon" style="background:${b.c}"><i class="fa-solid ${b.i}"></i></div>
        <div class="bk-info"><div class="bk-title">${b.t}</div><div class="bk-author">${b.a}</div></div>
        <span class="bk-tag">${b.tag}</span>
    </div>`).join('');

let T = JSON.parse(localStorage.getItem('sp')) || [], F = 'all';
const $ = id => document.getElementById(id);
$('iDate').value = new Date().toISOString().split('T')[0];
const sv = () => localStorage.setItem('sp', JSON.stringify(T));

function add() {
    const n = $('iTask').value.trim();
    if (!n) {
        $('iTask').style.borderColor = 'var(--danger)';
        setTimeout(() => $('iTask').style.borderColor = '', 600);
        return;
    }
    T.unshift({ id: Date.now(), name: n, sub: $('iSub').value.trim() || 'General', date: $('iDate').value, pri: $('iPri').value, done: false });
    sv(); render(); $('iTask').value = ''; $('iSub').value = '';
}

function tog(id) { const t = T.find(x => x.id === id); if (t) t.done = !t.done; sv(); render(); }
function del(id) { T = T.filter(x => x.id !== id); sv(); render(); }
function fd(d) { if (!d) return ''; return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }

function render() {
    const fl = T.filter(t => F === 'active' ? !t.done : F === 'done' ? t.done : true);
    if (!fl.length) $('list').innerHTML = `<div class="empty">${F === 'done' ? 'No completed tasks yet.' : F === 'active' ? 'All tasks completed.' : 'No tasks yet. Add one above.'}</div>`;
    else $('list').innerHTML = fl.map(t => `
        <div class="task${t.done ? ' done' : ''}">
            <div class="ck${t.done ? ' on' : ''}" onclick="tog(${t.id})"><i class="fa-solid fa-check"></i></div>
            <div class="dot dot-${t.pri[0]}"></div>
            <div class="t-body">
                <div class="t-name">${t.name}</div>
                <div class="t-meta"><span><i class="fa-solid fa-book"></i> ${t.sub}</span>${t.date ? `<span><i class="fa-regular fa-calendar"></i> ${fd(t.date)}</span>` : ''}</div>
            </div>
            <button class="del" onclick="del(${t.id})" aria-label="Delete"><i class="fa-solid fa-xmark"></i></button>
        </div>`).join('');
    const tot = T.length, dn = T.filter(x => x.done).length, pc = tot ? Math.round(dn / tot * 100) : 0;
    $('sT').textContent = tot; $('sD').textContent = dn; $('sL').textContent = tot - dn;
    $('pPct').textContent = pc + '% complete'; $('pFill').style.width = pc + '%';
}

document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); F = b.dataset.f; render();
}));

$('iTask').addEventListener('keydown', e => { if (e.key === 'Enter') add() });
$('iSub').addEventListener('keydown', e => { if (e.key === 'Enter') add() });
render();