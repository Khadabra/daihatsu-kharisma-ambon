(function () {
	'use strict';

	var restUrl = (window.kharismaFormsConfig && window.kharismaFormsConfig.restUrl) || '';
	var restNonce = (window.kharismaFormsConfig && window.kharismaFormsConfig.restNonce) || '';
	var forms = document.querySelectorAll('.ks-inquiry-form');
	if (!restUrl || !forms.length || !window.fetch) return;

	forms.forEach(function (form) {
		var card = form.closest('.ks-form-card');
		var okBox = card ? card.querySelector('.ks-js-feedback') : null;
		var errBox = card ? card.querySelector('.ks-js-error') : null;
		var submitBtn = form.querySelector('button[type="submit"]');

		form.addEventListener('submit', function (e) {
			e.preventDefault();
			if (okBox) okBox.hidden = true;
			if (errBox) errBox.hidden = true;

			var originalLabel = submitBtn ? submitBtn.textContent : '';
			if (submitBtn) {
				submitBtn.disabled = true;
				submitBtn.textContent = 'Mengirim...';
			}

			var fd = new FormData(form);
			var payload = {};
			fd.forEach(function (val, key) {
				payload[key] = val;
			});

			var headers = { 'Content-Type': 'application/json' };
			if (restNonce) {
				headers['X-WP-Nonce'] = restNonce;
			}

			fetch(restUrl, {
				method: 'POST',
				headers: headers,
				body: JSON.stringify(payload)
			})
				.then(function (res) {
					return res.json().then(function (body) {
						return { ok: res.ok, body: body };
					});
				})
				.then(function (result) {
					if (!result.ok) {
						throw new Error((result.body && result.body.message) || 'Terjadi kesalahan saat mengirim pesan.');
					}
					if (okBox) {
						okBox.textContent = '';
						var p = document.createElement('p');
						p.style.margin = '0';
						p.textContent = result.body.message || 'Pesan Anda berhasil terkirim.';
						okBox.appendChild(p);

						if (result.body.wa_url) {
							var link = document.createElement('a');
							link.href = result.body.wa_url;
							link.target = '_blank';
							link.rel = 'noopener noreferrer';
							link.className = 'ks-btn ks-btn-wa ks-btn-sm';
							link.style.marginTop = '10px';
							link.textContent = 'Lanjutkan Konfirmasi via WhatsApp';
							okBox.appendChild(link);
						}
						okBox.hidden = false;
					}
					form.reset();
				})
				.catch(function (err) {
					if (errBox) {
						errBox.textContent = err.message || 'Gagal mengirim permintaan. Silakan coba kembali.';
						errBox.hidden = false;
					}
				})
				.finally(function () {
					if (submitBtn) {
						submitBtn.disabled = false;
						submitBtn.textContent = originalLabel;
					}
				});
		});
	});
})();
