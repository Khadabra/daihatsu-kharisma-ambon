(function (root, factory) {
	'use strict';
	var matcher = factory();
	if (typeof module === 'object' && module.exports) {
		module.exports = matcher;
	}
	if (root) {
		root.KharismaFAQMatcher = matcher;
	}
})(typeof window !== 'undefined' ? window : null, function () {
	'use strict';

	var STOPWORDS = {
		apakah: 1, apa: 1, bagaimana: 1, gimana: 1, di: 1, ke: 1, dari: 1, yang: 1,
		dan: 1, atau: 1, untuk: 1, buat: 1, ada: 1, bisa: 1, dapat: 1, saya: 1, aku: 1,
		mau: 1, ingin: 1, tanya: 1, dong: 1, ya: 1, kah: 1, aja: 1, saja: 1, ini: 1,
		itu: 1, nya: 1, dengan: 1, pada: 1, kalo: 1, kalau: 1, boleh: 1, minta: 1,
		info: 1, informasi: 1, soal: 1, tentang: 1, tidak: 1, bukan: 1, mohon: 1
	};

	function normalize(text) {
		return String(text || '')
			.toLowerCase()
			.replace(/[^a-z0-9\s-]/g, ' ')
			.replace(/\s+/g, ' ')
			.trim();
	}

	function tokenize(text) {
		var norm = normalize(text);
		if (!norm) return [];
		var raw = norm.split(' ');
		var out = [];
		for (var i = 0; i < raw.length; i += 1) {
			var tok = raw[i];
			if (tok.length >= 2 && !STOPWORDS[tok] && out.indexOf(tok) === -1) {
				out.push(tok);
			}
		}
		return out;
	}

	function scoreFaq(queryNorm, queryTokens, faq) {
		var score = 0;
		var keywords = Array.isArray(faq.keywords) ? faq.keywords : [];
		var qNorm = normalize(faq.question);
		var qTokens = tokenize(faq.question);
		var aTokens = tokenize(faq.answer);

		// Phrase match on keywords (highest confidence).
		for (var k = 0; k < keywords.length; k += 1) {
			var kwNorm = normalize(keywords[k]);
			if (!kwNorm) continue;
			if (kwNorm.indexOf(' ') !== -1) {
				if (queryNorm.indexOf(kwNorm) !== -1) {
					score += 4.5;
				}
			} else if (queryTokens.indexOf(kwNorm) !== -1) {
				score += 2.4;
			} else if (kwNorm.length >= 4) {
				for (var qt = 0; qt < queryTokens.length; qt += 1) {
					if (queryTokens[qt].indexOf(kwNorm) !== -1 || kwNorm.indexOf(queryTokens[qt]) !== -1) {
						if (queryTokens[qt].length >= 4) {
							score += 1.4;
							break;
						}
					}
				}
			}
		}

		// Exact question match bonus.
		if (qNorm && queryNorm === qNorm) {
			score += 10;
		}

		// Question token overlap.
		for (var i = 0; i < queryTokens.length; i += 1) {
			var token = queryTokens[i];
			if (qTokens.indexOf(token) !== -1) {
				score += 1.6;
			} else if (token.length >= 4) {
				for (var j = 0; j < qTokens.length; j += 1) {
					if (qTokens[j].length >= 4 && (qTokens[j].indexOf(token) === 0 || token.indexOf(qTokens[j]) === 0)) {
						score += 0.8;
						break;
					}
				}
			}
			if (aTokens.indexOf(token) !== -1) {
				score += 0.5;
			}
		}

		return score;
	}

	function matchQuery(query, faqs) {
		var trimmed = String(query || '').trim();
		if (!trimmed) {
			return { status: 'empty', matches: [] };
		}
		if (!Array.isArray(faqs) || !faqs.length) {
			return { status: 'no_data', matches: [] };
		}

		var queryNorm = normalize(trimmed);
		var queryTokens = tokenize(trimmed);
		if (!queryTokens.length && queryNorm.length < 2) {
			return { status: 'no_match', matches: [] };
		}

		var scored = [];
		for (var i = 0; i < faqs.length; i += 1) {
			var s = scoreFaq(queryNorm, queryTokens, faqs[i]);
			if (s >= 2.0) {
				scored.push({ faq: faqs[i], score: s });
			}
		}

		if (!scored.length) {
			return { status: 'no_match', matches: [] };
		}

		scored.sort(function (a, b) {
			return b.score - a.score;
		});

		if (scored.length >= 2 && scored[0].score < 8 && scored[1].score / scored[0].score >= 0.72) {
			return {
				status: 'ambiguous',
				matches: scored.slice(0, 3).map(function (item) {
					return item.faq;
				})
			};
		}

		return {
			status: 'match',
			matches: [scored[0].faq]
		};
	}

	return {
		normalize: normalize,
		tokenize: tokenize,
		matchQuery: matchQuery
	};
});

(function () {
	'use strict';
	if (typeof document === 'undefined' || !window.KharismaFAQMatcher) return;

	var toggleBtn = document.getElementById('ks-chatbot-toggle');
	var panel = document.getElementById('ks-chatbot-panel');
	var closeBtn = document.getElementById('ks-chatbot-close');
	var messagesEl = document.getElementById('ks-chatbot-messages');
	var form = document.getElementById('ks-chatbot-form');
	var input = document.getElementById('ks-chatbot-input');
	var hint = document.getElementById('ks-chatbot-hint');

	if (!toggleBtn || !panel || !messagesEl || !form || !input) return;

	var cfg = window.kharismaChatbotConfig || {};
	var state = {
		faqs: (cfg.initial && Array.isArray(cfg.initial.faqs)) ? cfg.initial.faqs : [],
		dealer: (cfg.initial && cfg.initial.dealer) ? cfg.initial.dealer : {},
		initialized: false,
		loadedRemote: false
	};

	function scrollBottom() {
		messagesEl.scrollTop = messagesEl.scrollHeight;
	}

	function createMessageBubble(text, role) {
		var div = document.createElement('div');
		div.className = 'ks-chat-msg ' + (role === 'user' ? 'ks-chat-msg-user' : 'ks-chat-msg-bot');
		var p = document.createElement('p');
		p.style.margin = '0';
		p.textContent = text;
		div.appendChild(p);
		messagesEl.appendChild(div);
		scrollBottom();
		return div;
	}

	function appendChips(container, items) {
		if (!items || !items.length) return;
		var wrap = document.createElement('div');
		wrap.className = 'ks-chat-chips';
		items.forEach(function (faq) {
			var btn = document.createElement('button');
			btn.type = 'button';
			btn.className = 'ks-chat-chip';
			btn.textContent = faq.question;
			btn.addEventListener('click', function () {
				handleQuestion(faq.question, faq);
			});
			wrap.appendChild(btn);
		});
		container.appendChild(wrap);
		scrollBottom();
	}

	function appendContactCta(container, label) {
		var waUrl = state.dealer && state.dealer.whatsapp_url;
		var contactUrl = (state.dealer && state.dealer.contact_url) || '/hubungi-kami/';
		var link = document.createElement('a');
		link.className = 'ks-chat-cta';
		if (waUrl) {
			link.href = waUrl;
			link.target = '_blank';
			link.rel = 'noopener noreferrer';
			link.textContent = label || 'Tanya via WhatsApp Sales';
		} else {
			link.className = 'ks-chat-cta ks-chat-cta-dark';
			link.href = contactUrl;
			link.textContent = 'Buka Halaman Hubungi Kami';
		}
		container.appendChild(link);
		scrollBottom();
	}

	function renderGreeting() {
		var greeting = (state.dealer && state.dealer.greeting) ||
			'Halo, ketik pertanyaan seputar unit mobil, servis, atau lokasi Daihatsu Kharisma Sentosa Ambon.';
		var bubble = createMessageBubble(greeting, 'bot');

		var suggested = state.faqs.filter(function (f) {
			return !!f.suggested;
		}).slice(0, 5);

		if (suggested.length) {
			appendChips(bubble, suggested);
		} else if (!state.faqs.length) {
			var info = document.createElement('p');
			info.style.margin = '8px 0 0';
			info.style.fontSize = '0.82rem';
			info.style.color = '#4a5058';
			info.textContent = 'Daftar FAQ belum diisi di Dashboard. Anda dapat langsung menghubungi tim dealer di bawah ini.';
			bubble.appendChild(info);
			appendContactCta(bubble);
		}
	}

	function fetchLatestFaqs() {
		if (state.loadedRemote || !cfg.restUrl || !window.fetch) return;
		state.loadedRemote = true;

		fetch(cfg.restUrl)
			.then(function (res) {
				if (!res.ok) throw new Error('HTTP ' + res.status);
				return res.json();
			})
			.then(function (data) {
				if (data && Array.isArray(data.faqs)) {
					state.faqs = data.faqs;
				}
				if (data && data.dealer) {
					state.dealer = data.dealer;
				}
				if (!state.initialized) {
					state.initialized = true;
					renderGreeting();
				}
			})
			.catch(function () {
				if (!state.initialized) {
					state.initialized = true;
					renderGreeting();
				}
			});
	}

	function handleQuestion(rawText, directFaq) {
		if (hint) hint.hidden = true;
		var text = String(rawText || '').trim();
		if (!text) {
			if (hint) {
				hint.textContent = 'Silakan ketik pertanyaan Anda terlebih dahulu.';
				hint.hidden = false;
			}
			input.focus();
			return;
		}

		createMessageBubble(text, 'user');
		input.value = '';

		if (directFaq) {
			var directBubble = createMessageBubble(directFaq.answer, 'bot');
			appendContactCta(directBubble, 'Hubungi Sales via WhatsApp');
			return;
		}

		var result = window.KharismaFAQMatcher.matchQuery(text, state.faqs);

		if (result.status === 'match') {
			var match = result.matches[0];
			var b = createMessageBubble(match.answer, 'bot');
			appendContactCta(b, 'Butuh info lebih lanjut? WhatsApp Sales');
		} else if (result.status === 'ambiguous') {
			var amb = createMessageBubble('Saya menemukan beberapa topik yang mirip. Mana yang Anda maksud?', 'bot');
			appendChips(amb, result.matches);
		} else if (result.status === 'no_data') {
			var nd = createMessageBubble('Saat ini daftar FAQ belum tersedia. Silakan hubungi tim dealer secara langsung.', 'bot');
			appendContactCta(nd);
		} else {
			var fb = createMessageBubble(
				'Maaf, saya belum menemukan jawaban yang sesuai di daftar FAQ resmi kami. Pertanyaan Anda dapat ditanyakan langsung ke tim dealer.',
				'bot'
			);
			appendContactCta(fb, 'Tanya Langsung via WhatsApp Sales');
		}
	}

	function setOpen(open) {
		panel.hidden = !open;
		toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
		if (open) {
			if (!state.initialized) {
				state.initialized = true;
				renderGreeting();
			}
			fetchLatestFaqs();
			input.focus();
		} else {
			toggleBtn.focus();
		}
	}

	toggleBtn.addEventListener('click', function () {
		setOpen(panel.hidden);
	});

	if (closeBtn) {
		closeBtn.addEventListener('click', function () {
			setOpen(false);
		});
	}

	form.addEventListener('submit', function (e) {
		e.preventDefault();
		handleQuestion(input.value, null);
	});

	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && !panel.hidden) {
			setOpen(false);
		}
	});
})();
