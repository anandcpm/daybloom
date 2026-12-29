const $ = (id) => document.getElementById(id);
for (let i = 0; i < 10; i++)
  $('flower').innerHTML +=
    '<ellipse cx="20" cy="10" rx="4" ry="10" fill="#ee8148" transform="rotate(' +
    36 * i +
    ' 20 20)"/>';
$('flower').innerHTML += '<circle cx="20" cy="20" r="6" fill="#774129"/>';
for (let i = 0; i < 49; i++) {
  let x = 405 + i * 6.7,
    s = (0.23 + 0.86 * Math.pow(i / 48, 2)) * (0.6 + Math.sin(i * 42) ** 2);
  $('forest').innerHTML +=
    '<use href="#tree" transform="translate(' +
    x +
    ' ' +
    (211 - (x - 405) * 0.158 - 37 * s) +
    ') scale(' +
    s +
    ')"/>';
}
const icons = [
  ['Heart', '#ffe4de', '#c45645', 'M12 21C-8 8 6-2 12 6 18-2 32 8 12 21Z'],
  [
    'Dumbbell',
    '#e0efe4',
    '#31765c',
    'M6 6v12M3 9v6M18 6v12M21 9v6M6 12h12M1 12h2M21 12h2',
  ],
  [
    'Paw',
    '#fff0ce',
    '#a66913',
    'M7 14Q12 7 17 14C22 21 16 22 12 20 8 22 2 21 7 14ZM5 9a1.5 2 0 1 1-3 0 1.5 2 0 1 1 3 0M10 5a1.5 2 0 1 1-3 0 1.5 2 0 1 1 3 0M17 5a1.5 2 0 1 1-3 0 1.5 2 0 1 1 3 0M22 9a1.5 2 0 1 1-3 0 1.5 2 0 1 1 3 0',
  ],
  [
    'Lotus',
    '#eee6fc',
    '#8160b2',
    'M12 20Q4 11 12 3 20 11 12 20ZM8 11L2 8Q2 20 12 20 22 20 22 8L16 11',
  ],
  ['Code', '#dfedff', '#396eab', 'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16'],
  ['Star', '#fce2eb', '#ac466f', 'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z'],
];
const svg = (p) =>
    '<svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    p +
    '"/></svg>',
  style = (i) => '--bg:' + icons[i][1] + ';--ink:' + icons[i][2],
  badge = (i) =>
    '<span class=badge style="' + style(i) + '">' + svg(icons[i][3]) + '</span>';
let data = ['Be good', 'Exercise', 'Play time with the pups', 'Meditation', 'Coding'].map(
    (name, i) => ({ name, i, days: {} }),
  ),
  offset = 0,
  editing,
  icon;
try {
  data = JSON.parse(localStorage.daybloom || 'null') || data;
} catch {}
function save() {
  try {
    localStorage.daybloom = JSON.stringify(data);
  } catch {
    $('note').textContent =
      'Storage unavailable. Changes will only last while this page is open.';
  }
  render();
}
const fmt = (d, opts) => d.toLocaleDateString('en-US', opts),
  key = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-');
function render() {
  let now = new Date(),
    count = data.filter((h) => h.days[key(now)]).length;
  $('date').textContent = fmt(now, { weekday: 'long', month: 'long', day: 'numeric' });
  $('greet').textContent =
    'Good ' +
    (now.getHours() < 12 ? 'morning' : now.getHours() < 18 ? 'afternoon' : 'evening') +
    ', Anand';
  $('score').textContent = count + ' of ' + data.length + ' habits complete today';
  $('fill').style.width = (count / (data.length || 1)) * 100 + '%';
  let days = Array.from(
    { length: 7 },
    (_, i) =>
      new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - ((now.getDay() + 6) % 7) + offset * 7 + i,
      ),
  );
  $('range').textContent =
    fmt(days[0], { month: 'short', day: 'numeric' }) +
    ' – ' +
    fmt(days[6], { month: 'short', day: 'numeric', year: 'numeric' });
  $('next').disabled = !offset;
  const current = (d) => (key(now) == key(d) ? ' current' : '');
  $('grid').innerHTML =
    '<div class=row><div style="align-self:center;padding-left:8px;color:#586462;font-size:14px">Daily habits</div>' +
    days
      .map(
        (d) =>
          '<div class="day' +
          current(d) +
          '"><span>' +
          fmt(d, { weekday: 'short' }) +
          '</span>' +
          d.getDate() +
          '</div>',
      )
      .join('') +
    '</div>';
  data.forEach((h) => {
    let row = document.createElement('div');
    row.className = 'row';
    row.style = style(h.i);
    row.innerHTML = '<button class=label>' + badge(h.i) + '<span></span></button>';
    row.firstChild.lastChild.textContent = h.name;
    row.firstChild.onclick = () => edit(h);
    const heading = document.createElement('div');
    heading.className = 'habit-heading';
    heading.append(row.firstChild);
    row.append(heading);
    if (data.length > 1) addGrip(row, heading, h);
    days.forEach((d) => {
      let k = key(d),
        cell = document.createElement('div'),
        b = document.createElement('button');
      cell.className = 'cell' + current(d);
      b.className = 'box';
      b.disabled = d > now;
      b.setAttribute('aria-label', h.name + ' ' + d.toDateString());
      b.setAttribute('aria-pressed', !!h.days[k]);
      b.innerHTML = '<i>' + (h.days[k] ? svg('M5 12l5 5 9-10') : '') + '</i>';
      b.onclick = () => {
        if (h.days[k]) delete h.days[k];
        else h.days[k] = true;
        save();
        $('grid').children[data.indexOf(h) + 1].children[
          days.indexOf(d) + 1
        ].firstChild.focus({ preventScroll: true });
      };
      cell.append(b);
      row.append(cell);
    });
    $('grid').append(row);
  });
  if (!data.length)
    $('grid').innerHTML =
      '<p style="text-align:center">Add a habit to start tracking.</p>';
}
function addGrip(row, heading, habit) {
  const grip = document.createElement('button');
  grip.className = 'grip';
  grip.textContent = '⠿';
  grip.title = 'Drag or use arrow keys to reorder';
  grip.setAttribute('aria-label', 'Reorder ' + habit.name);
  grip.setAttribute('aria-keyshortcuts', 'ArrowUp ArrowDown');
  heading.prepend(grip);

  const start = data.indexOf(habit);
  function move(to) {
    if (to === start || to < 0 || to >= data.length) return;
    data.splice(start, 1);
    data.splice(to, 0, habit);
    save();
    $('grid').querySelectorAll('.grip')[to].focus();
    $('announcement').textContent =
      habit.name + ' moved to position ' + (to + 1) + ' of ' + data.length;
  }

  grip.onkeydown = (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    move(start + (event.key === 'ArrowUp' ? -1 : 1));
  };

  grip.onpointerdown = (event) => {
    if (!event.isPrimary || event.button !== 0 || $('grid').querySelector('.dragging'))
      return;
    const rows = Array.from($('grid').children).slice(1);
    const bounds = rows.map((item) => item.getBoundingClientRect());
    const origin = event.pageY;
    let pointerY = event.clientY;
    let target = start;
    let frame;
    grip.setPointerCapture(event.pointerId);
    row.classList.add('dragging');

    // Measure once so preview translations never affect the drop position.
    function preview() {
      const dy = pointerY + window.scrollY - origin;
      const center = bounds[start].top + bounds[start].height / 2 + dy;
      target = bounds.filter(
        (rect, i) =>
          i !== start && center >= rect.top + rect.height * (i < start ? 0.75 : 0.25),
      ).length;
      rows.forEach((item, i) => {
        let shift = 0;
        if (i === start) shift = dy;
        else if (i > start && i <= target) shift = -bounds[start].height;
        else if (i < start && i >= target) shift = bounds[start].height;
        item.style.transform = shift ? 'translateY(' + shift + 'px)' : '';
      });
    }
    function scroll() {
      if (!row.isConnected) return;
      const speed = pointerY < 48 ? -8 : pointerY > innerHeight - 48 ? 8 : 0;
      if (speed) {
        window.scrollBy(0, speed);
        preview();
      }
      frame = requestAnimationFrame(scroll);
    }
    grip.onpointermove = (e) => {
      if (e.pointerId !== event.pointerId) return;
      pointerY = e.clientY;
      preview();
      if (!frame) frame = requestAnimationFrame(scroll);
    };
    grip.onpointerup =
      grip.onlostpointercapture =
      grip.onpointercancel =
        (e) => {
          if (e.pointerId !== event.pointerId) return;
          cancelAnimationFrame(frame);
          grip.onpointermove =
            grip.onpointerup =
            grip.onlostpointercapture =
            grip.onpointercancel =
              null;
          row.classList.remove('dragging');
          rows.forEach((item) => (item.style.transform = ''));
          if (e.type === 'pointerup') move(target);
        };
  };
}

function edit(h) {
  editing = h;
  icon = h?.i ?? 5;
  $('title').textContent = h ? 'Edit habit' : 'Add habit';
  $('habit').value = h?.name || '';
  $('remove').hidden = !h;
  $('remove').style.display = h ? 'flex' : 'none';
  $('remove').textContent = 'Delete';
  pick(icon);
  $('modal').showModal();
  $('habit').focus();
}
function pick(i) {
  icon = i;
  $('choices').innerHTML = icons
    .map(
      ([name], j) =>
        '<button type=button aria-label="' +
        name +
        '" aria-pressed="' +
        (j === i) +
        '" class="' +
        (j === i ? 'chosen' : '') +
        '">' +
        badge(j) +
        '</button>',
    )
    .join('');
  Array.from($('choices').children).forEach((b, j) => (b.onclick = () => pick(j)));
}
$('add').onclick = () => edit(null);
$('cancel').onclick = () => $('modal').close();
$('remove').onclick = () => {
  if ($('remove').textContent == 'Delete')
    return ($('remove').textContent = 'Delete history too?');
  data.splice(data.indexOf(editing), 1);
  $('modal').close();
  save();
};
$('form').onsubmit = (e) => {
  e.preventDefault();
  let name = $('habit').value.trim();
  if (!name) return;
  if (editing) Object.assign(editing, { name, i: icon });
  else data.push({ name, i: icon, days: {} });
  $('modal').close();
  save();
};
$('prev').onclick = () => {
  offset--;
  render();
};
$('next').onclick = () => {
  offset++;
  render();
};
$('today').onclick = () => {
  offset = 0;
  render();
};
document.onvisibilitychange = () => {
  if (!document.hidden) render();
};
render();
