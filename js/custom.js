/* Phones: when the menu opens and does not fit on the screen, move up so that all of it can be seen */
(function () {
	var button = document.querySelector('.menu-toggle'), bar = document.querySelector('.navigation-top');
	if (!button || !bar) return;
	bar.addEventListener('click', function (e) {
		if (!e.target.closest('.menu-toggle, .dropdown-toggle')) return;
		setTimeout(function () {
			var box = bar.getBoundingClientRect(), open = button.getAttribute('aria-expanded') === 'true';
			if (open && box.bottom > window.innerHeight && box.top > 0) window.scrollBy({ top: box.top, behavior: 'smooth' });
		}, 0);
	});
})();

/* Photos: open large on top of the page, with buttons to close and to move to the next one */
(function () {
	var links = [].filter.call(document.querySelectorAll('.entry-content a[href]'), function (a) {
		return a.querySelector('img') && /\.(jpe?g|png)$/i.test(a.getAttribute('href'));
	});
	if (!links.length || !window.HTMLDialogElement) return;
	var it = document.documentElement.lang === 'it', now = 0, view = document.createElement('dialog'), photo = document.createElement('img');
	function button(name, sign, label, action) {
		var b = document.createElement('button');
		b.type = 'button'; b.className = name; b.textContent = sign; b.setAttribute('aria-label', label);
		b.addEventListener('click', action); view.appendChild(b);
	}
	function show(n) {
		now = (n + links.length) % links.length;
		photo.src = links[now].href; photo.alt = links[now].querySelector('img').alt;
	}
	view.className = 'photo-view';
	view.setAttribute('aria-label', it ? 'Foto' : 'Photo');
	button('photo-close', '\u00d7', it ? 'Chiudi' : 'Close', function () { view.close(); });
	button('photo-prev', '\u2039', it ? 'Foto precedente' : 'Previous photo', function () { show(now - 1); });
	button('photo-next', '\u203a', it ? 'Foto successiva' : 'Next photo', function () { show(now + 1); });
	view.appendChild(photo);
	document.body.appendChild(view);
	view.addEventListener('click', function (e) { if (e.target === view) view.close(); });
	view.addEventListener('keydown', function (e) {
		if (e.key === 'ArrowLeft') show(now - 1);
		if (e.key === 'ArrowRight') show(now + 1);
	});
	links.forEach(function (a, n) {
		a.classList.add('photo-link');
		a.addEventListener('click', function (e) {
			if (e.ctrlKey || e.metaKey || e.shiftKey) return;
			e.preventDefault(); show(n); view.showModal();
		});
	});
})();
