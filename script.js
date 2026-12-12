// Expand / collapse all deliverables on a project page
document.querySelectorAll('[data-toggle-all]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var items = document.querySelectorAll('.dl details');
    var open = Array.prototype.some.call(items, function (d) { return !d.open; });
    items.forEach(function (d) { d.open = open; });
    btn.textContent = open ? 'Collapse all' : 'Expand all';
  });
});

// Photo carousels
document.querySelectorAll('[data-car]').forEach(function (car) {
  var slides = car.querySelectorAll('.cslide'), n = slides.length, i = 0;
  var count = car.nextElementSibling && car.nextElementSibling.hasAttribute('data-count') ? car.nextElementSibling : null;
  function go(k) {
    slides[i].classList.remove('on'); i = (k + n) % n; slides[i].classList.add('on');
    if (count) count.textContent = (i + 1) + ' / ' + n;
  }
  var pv = car.querySelector('[data-prev]'), nx = car.querySelector('[data-next]');
  if (pv) pv.addEventListener('click', function () { go(i - 1); });
  if (nx) nx.addEventListener('click', function () { go(i + 1); });
  var auto = parseInt(car.getAttribute('data-auto') || '0', 10), timer = null;
  function start() {
    if (!auto || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    stop(); timer = setInterval(function () { go(i + 1); }, auto);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  car.addEventListener('mouseenter', stop); car.addEventListener('mouseleave', start);
  car.querySelectorAll('.cbtn').forEach(function (b) { b.addEventListener('click', start); });
  start();
  car.setAttribute('tabindex', '0');
  car.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') go(i - 1); else if (e.key === 'ArrowRight') go(i + 1);
  });
});
