/* Front page map: a click on a state shows its newest rulings. Nothing is sent anywhere. */
(function () {
  'use strict';
  var box = document.getElementById('fmap');
  if (!box) return;
  var shapes = [].slice.call(box.querySelectorAll('.st')), open = null;
  function place(path, card) {
    if (window.matchMedia('(max-width:760px)').matches) { card.style.left = card.style.top = ''; return; }
    /* the card sits in the lower corner away from the chosen state, so the state stays in view */
    var b = box.getBoundingClientRect(), p = path.getBoundingClientRect(), w = card.offsetWidth;
    var left = p.left + p.width / 2 < b.left + b.width / 2 ? b.width - w : 0;
    var top = Math.round(b.height * (p.top + p.height / 2 > b.top + b.height * 0.6 ? 0.02 : 0.58));
    card.style.left = left + 'px'; card.style.top = top + 'px';
  }
  function show(st) {
    if (open) { open.card.hidden = true; open.path.classList.remove('on'); }
    var path = box.querySelector('.st[data-st="' + st + '"]'), card = document.getElementById('fcard-' + st);
    if (!path || !card || (open && open.st === st)) { open = null; return; }
    path.parentNode.appendChild(path);   /* draw the chosen state on top, so its outline is whole */
    path.classList.add('on'); card.hidden = false; place(path, card);
    open = { st: st, path: path, card: card };
  }
  shapes.forEach(function (s) {
    s.addEventListener('click', function () { show(s.dataset.st); });
    s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(s.dataset.st); } });
  });
  [].forEach.call(box.querySelectorAll('.fx'), function (x) { x.addEventListener('click', function () { if (open) show(open.st); }); });
  window.addEventListener('resize', function () { if (open) place(open.path, open.card); });
  if (box.dataset.first) show(box.dataset.first);
})();
