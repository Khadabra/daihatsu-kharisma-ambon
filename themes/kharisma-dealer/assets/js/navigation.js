(function () {
	'use strict';

	var header = document.getElementById('site-header');
	var openBtn = document.getElementById('ks-mobile-open');
	var closeBtn = document.getElementById('ks-mobile-close');
	var drawer = document.getElementById('ks-mobile-drawer');
	var backdrop = document.getElementById('ks-drawer-backdrop');

	function onScroll() {
		if (!header) return;
		header.classList.toggle('is-scrolled', window.scrollY > 12);
	}
	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	function setDrawerOpen(isOpen) {
		if (!drawer || !backdrop || !openBtn) return;
		drawer.classList.toggle('is-open', isOpen);
		backdrop.classList.toggle('is-open', isOpen);
		drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
		openBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
		backdrop.hidden = !isOpen;
		document.body.style.overflow = isOpen ? 'hidden' : '';

		if (isOpen && closeBtn) {
			closeBtn.focus();
		} else if (!isOpen) {
			openBtn.focus();
		}
	}

	if (openBtn) {
		openBtn.addEventListener('click', function () {
			setDrawerOpen(true);
		});
	}
	if (closeBtn) {
		closeBtn.addEventListener('click', function () {
			setDrawerOpen(false);
		});
	}
	if (backdrop) {
		backdrop.addEventListener('click', function () {
			setDrawerOpen(false);
		});
	}

	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
			setDrawerOpen(false);
		}
	});
})();
