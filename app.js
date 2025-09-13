/*****************************************
 * Tiny DOM helpers
 *****************************************/
// $  -> querySelector (first match)
// $$ -> querySelectorAll (array of matches)
const $  = (sel, scope) => (scope || document).querySelector(sel);
const $$ = (sel, scope) => Array.from((scope || document).querySelectorAll(sel));


/*****************************************
 * Mobile nav toggle
 *****************************************/
const toggle = $('.nav-toggle');
const nav    = $('#nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  // Keep accessibility state in sync
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});


/*****************************************
 * Footer year
 *****************************************/
$('#year').textContent = new Date().getFullYear();


/*****************************************
 * Fixtures data (demo)
 * Replace with real data later or fetch from a JSON/CMS.
 *****************************************/
const fixtures = [
  { date: '2025-09-20', team: 'Men',   opponent: 'Harlow Hawks',        venue: 'Home', tip: '19:30', result: null },
  { date: '2025-09-22', team: 'U18',   opponent: 'Chelmsford Chargers', venue: 'Away', tip: '18:00', result: null },
  { date: '2025-09-24', team: 'Women', opponent: 'Cambridge Cats',      venue: 'Home', tip: '20:00', result: 'W 61–54' },
];


/*****************************************
 * Render fixtures into cards
 *****************************************/
function renderFixtures(list) {
  const cont = $('#fixturesList');
  cont.innerHTML = '';

  list.forEach(f => {
    const el = document.createElement('article');
    el.className = 'card';

    el.innerHTML = `
      <h3>${f.team} vs ${f.opponent}</h3>
      <p class="muted">
        ${new Date(f.date).toLocaleDateString()} · ${f.venue} · Tip ${f.tip}
      </p>
      ${f.result ? `<p><strong>Result:</strong> ${f.result}</p>` : ''}
    `;

    cont.appendChild(el);
  });
}

// Initial render
renderFixtures(fixtures);


/*****************************************
 * Team filter (select dropdown)
 *****************************************/
$('#teamFilter').addEventListener('change', (e) => {
  const v = e.target.value;
  const filtered = (v === 'all') ? fixtures : fixtures.filter(x => x.team === v);
  renderFixtures(filtered);
});


/*****************************************
 * "This Week" widget
 * Show fixtures whose date falls within the current week.
 *****************************************/
function isThisWeek(d) {
  const now = new Date();

  // Start of week (Sunday)
  const start = new Date(now);
  start.setDate(now.getDate() - now.getDay());

  // End of week (next Sunday)
  const end = new Date(start);
  end.setDate(start.getDate() + 7);

  return d >= start && d < end;
}

const weekUl = $('#this-week');

fixtures
  .filter(f => isThisWeek(new Date(f.date)))
  .forEach(f => {
    const li = document.createElement('li');
    li.textContent = `${new Date(f.date).toLocaleDateString()} – ${f.team} vs ${f.opponent} (${f.venue})`;
    weekUl.appendChild(li);
  });

// Fallback if no fixtures this week
if (!weekUl.children.length) {
  const li = document.createElement('li');
  li.className = 'muted';
  li.textContent = 'No fixtures this week.';
  weekUl.appendChild(li);
}


/*****************************************
 * Join form (client-side demo)
 * - Prevents full page reload
 * - Logs data
 * - Shows a simple confirmation
 * Wire this to EmailJS / backend later.
 *****************************************/
document.forms.joinForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Grab form data as a plain object
  const data = Object.fromEntries(new FormData(e.target).entries());
  console.log('Join enquiry:', data);

  alert('Thanks! Your enquiry has been received.');
  e.target.reset();
});
