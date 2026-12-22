const TRAINERS = [
  { img: 'sergey',   name: 'Сергей',   ig: 'parazyan_sergey' },
  { img: 'erik',     name: 'Эрик',     ig: 'eriksport777' },
  { img: 'anna',     name: 'Анна',     ig: 'annachizmanidi' },
  { img: 'kristina', name: 'Кристина', ig: '_asadovakristina' },
  { img: 'katya',    name: 'Екатерина',ig: '_katushab_' },
  { img: 'derenik',  name: 'Дереник',  ig: 'derenik_fit_pyatigorsk' },
  { img: 'savva',    name: 'Савва',    ig: '______savva______' },
  { img: 'anzhela',  name: 'Анжела',   ig: 'anzhelakuleshova4663' },
  { img: 'phone',    name: 'Тренер',   tel: '+79682698759', telText: '+7 968 269-87-59' },
  { img: 'trainer13',name: 'Тренер',   note: 'Запись через администратора' },
];

document.getElementById('trainers').innerHTML = TRAINERS.map(t => {
  const link = t.ig
    ? `<a href="https://www.instagram.com/${t.ig}/" target="_blank" rel="noopener">@${t.ig}</a>`
    : t.tel ? `<a href="tel:${t.tel}">${t.telText}</a>`
    : `<a href="tel:+79614911173">${t.note}</a>`;
  return `<article class="card">
    <div class="ph"><img src="img/t/${t.img}.jpg" alt="${t.name}" loading="lazy"></div>
    <h3>${t.name}</h3>${link}
  </article>`;
}).join('');

// Открыто ли сейчас (время Пятигорска, UTC+3)
(function () {
  const el = document.getElementById('now');
  const d = new Date(Date.now() + (new Date().getTimezoneOffset() + 180) * 60000);
  const h = d.getHours() + d.getMinutes() / 60;
  const close = d.getDay() === 0 ? 22 : 24;
  const open = h >= 7 && h < close;
  el.className = 'now ' + (open ? 'on' : 'off');
  el.textContent = open
    ? `Сейчас открыто — до ${close === 24 ? '24:00' : '22:00'}`
    : 'Сейчас закрыто — откроемся в 07:00';
})();
