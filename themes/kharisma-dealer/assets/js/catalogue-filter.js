(function () {
	'use strict';

	var controls = document.querySelector('[data-catalogue-controls]');
	var grid = document.querySelector('[data-catalogue-grid]');
	var empty = document.querySelector('[data-catalogue-empty]');
	if (!controls || !grid) return;

	var tabs = controls.querySelectorAll('[data-filter]');
	var searchInput = controls.querySelector('[data-catalogue-search]');
	var cards = grid.querySelectorAll('.ks-vehicle-card');
	var activeCategory = 'all';

	function applyFilter() {
		var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
		var visibleCount = 0;

		cards.forEach(function (card) {
			var cats = (card.getAttribute('data-category') || '').split(/\s+/);
			var haystack = (card.getAttribute('data-search') || '').toLowerCase();
			var matchCat = activeCategory === 'all' || cats.indexOf(activeCategory) !== -1;
			var matchQuery = !q || haystack.indexOf(q) !== -1;
			var show = matchCat && matchQuery;

			card.hidden = !show;
			if (show) visibleCount += 1;
		});

		if (empty) {
			empty.hidden = visibleCount > 0;
		}
	}

	tabs.forEach(function (tab) {
		tab.addEventListener('click', function () {
			activeCategory = tab.getAttribute('data-filter') || 'all';
			tabs.forEach(function (btn) {
				var selected = btn === tab;
				btn.classList.toggle('is-active', selected);
				btn.setAttribute('aria-selected', selected ? 'true' : 'false');
			});
			applyFilter();
		});
	});

	if (searchInput) {
		searchInput.addEventListener('input', applyFilter);
	}
})();
