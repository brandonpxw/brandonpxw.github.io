// Email link: also copy the address, since mailto: does nothing
// on computers without an email app set up.
(function () {
  'use strict';

  Array.prototype.slice.call(document.querySelectorAll('[data-email]')).forEach(function (link) {
    var label = link.textContent;
    link.addEventListener('click', function () {
      var address = link.getAttribute('data-email');
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(address).then(function () {
        link.textContent = 'copied ✓ ' + address;
        setTimeout(function () { link.textContent = label; }, 2500);
      }).catch(function () {});
    });
  });
})();

// Homepage project filter and "show all" toggle.
// Without JavaScript every project is still listed.
(function () {
  'use strict';

  var list = document.querySelector('[data-projects]');
  if (!list) return;

  var LIMIT = 4;
  var rows = Array.prototype.slice.call(list.querySelectorAll('.row'));
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var more = document.querySelector('[data-more]');
  var filter = 'all';
  var showAll = false;

  function matches(row) {
    return filter === 'all' || row.getAttribute('data-group') === filter;
  }

  // Counts next to each filter, e.g. "sit 2"
  buttons.forEach(function (btn) {
    var id = btn.getAttribute('data-filter');
    var n = id === 'all' ? rows.length : rows.filter(function (r) { return r.getAttribute('data-group') === id; }).length;
    btn.textContent = id + ' ' + n;
    if (n === 0 && id !== 'all') btn.hidden = true;
  });

  function render() {
    var shown = 0;
    var total = 0;
    rows.forEach(function (row) {
      if (!matches(row)) { row.hidden = true; return; }
      total += 1;
      row.hidden = !showAll && shown >= LIMIT;
      if (!row.hidden) shown += 1;
    });
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-filter') === filter ? 'true' : 'false');
    });
    if (more) {
      more.hidden = total <= LIMIT;
      more.textContent = showAll ? '↑ show less' : '↓ show all ' + total;
      more.setAttribute('aria-expanded', showAll ? 'true' : 'false');
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filter = btn.getAttribute('data-filter');
      showAll = false;
      render();
    });
  });

  if (more) {
    more.addEventListener('click', function () {
      showAll = !showAll;
      render();
    });
  }

  render();
})();
