(function () {
	'use strict';

	// Photo gallery switcher.
	var heroImg = document.getElementById('ks-gallery-hero-img');
	var thumbBtns = document.querySelectorAll('.ks-thumb-btn');
	if (heroImg && thumbBtns.length) {
		thumbBtns.forEach(function (btn) {
			btn.addEventListener('click', function () {
				var full = btn.getAttribute('data-full');
				var alt = btn.getAttribute('data-alt') || '';
				if (!full) return;
				heroImg.setAttribute('src', full);
				heroImg.setAttribute('alt', alt);
				thumbBtns.forEach(function (t) {
					t.classList.toggle('is-active', t === btn);
				});
			});
		});
	}

	// Interactive variant selector updating price display & WhatsApp message.
	var waBtn = document.getElementById('ks-vehicle-wa-btn');
	var priceEl = document.getElementById('ks-selected-price');
	var variantLabel = document.getElementById('ks-selected-variant-label');
	var selectBtns = document.querySelectorAll('.ks-select-variant');

	selectBtns.forEach(function (btn) {
		btn.addEventListener('click', function () {
			var name = btn.getAttribute('data-variant-name') || '';
			var price = btn.getAttribute('data-variant-price') || '';

			document.querySelectorAll('[data-variant-row]').forEach(function (row) {
				row.classList.remove('is-selected');
			});
			var row = btn.closest('[data-variant-row]');
			if (row) row.classList.add('is-selected');

			if (priceEl && price) {
				priceEl.textContent = price;
			}
			if (variantLabel && name) {
				variantLabel.textContent = 'Varian dipilih: ' + name;
				variantLabel.hidden = false;
			}
			if (waBtn) {
				var phone = waBtn.getAttribute('data-wa-phone') || '';
				var title = waBtn.getAttribute('data-vehicle-title') || '';
				if (phone) {
					var digits = phone;
					if (digits.indexOf('0') === 0) {
						digits = '62' + digits.slice(1);
					}
					var msg = 'Halo Daihatsu Kharisma Sentosa Ambon, saya ingin menanyakan harga OTR dan ketersediaan unit ' + title + (name ? ' varian ' + name : '') + '.';
					waBtn.setAttribute('href', 'https://wa.me/' + digits + '?text=' + encodeURIComponent(msg));
				}
			}
		});
	});
})();
