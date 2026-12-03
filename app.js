const rm = matchMedia('(prefers-reduced-motion:reduce)').matches, $ = (s, r = document) => [...r.querySelectorAll(s)];
const tabs = $('.tabs button'), panes = $('.pn');
const pick = i => { tabs.forEach((b, k) => { b.setAttribute('aria-selected', k == i); b.tabIndex = k == i ? 0 : -1 }); panes.forEach((p, k) => p.classList.toggle('on', k == i)) };
tabs.forEach((b, i) => { b.onclick = () => pick(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + tabs.length) % tabs.length; pick(n); tabs[n].focus() } } });
const lb = document.getElementById('lb');
$('.zb').forEach(b => b.onclick = () => { lb.firstElementChild.src = b.firstElementChild.src; lb.classList.add('on') });
lb.onclick = () => lb.classList.remove('on'); addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('on') });
const pg = document.getElementById('pg');
addEventListener('scroll', () => { pg.style.width = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 100 + '%' }, { passive: true });
const fmt = (v, d) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
function count(el) {
    const to = +el.dataset.to, d = (el.textContent.split(',')[1] || '').length, t0 = performance.now();
    const f = t => { const k = Math.min(1, (t - t0) / 1400); el.textContent = fmt(to * (1 - Math.pow(1 - k, 3)), d); if (k < 1) requestAnimationFrame(f) }; requestAnimationFrame(f)
}
if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); $('.cnt', e.target).forEach(c => rm || count(c)); io.unobserve(e.target) } }), { threshold: .15 });
    $('.rv').forEach(el => io.observe(el));
    const links = $('.links a'), so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)) }), { rootMargin: '-40% 0px -55% 0px' });
    $('section').forEach(s => so.observe(s));
} else $('.rv').forEach(el => el.classList.add('in'));

const nv = document.querySelector('nav'), mn = document.getElementById('mn');
if (mn) {
    const setMenu = open => { nv.classList.toggle('open', open); mn.setAttribute('aria-expanded', open); mn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu') };
    mn.onclick = () => setMenu(!nv.classList.contains('open'));
    $('.links a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false) });
    document.addEventListener('click', e => { if (!nv.contains(e.target)) setMenu(false) });
    matchMedia('(min-width:981px)').addEventListener('change', e => { if (e.matches) setMenu(false) });
}
