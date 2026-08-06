document.addEventListener('DOMContentLoaded', () => {
	const teamCards = document.querySelectorAll('.team-card');

	if (!teamCards.length) {
		return;
	}

	// Fallback for older browsers: show cards immediately.
	if (!('IntersectionObserver' in window)) {
		teamCards.forEach((card) => card.classList.add('in-view'));
		return;
	}

	const observer = new IntersectionObserver(
		(entries, currentObserver) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) {
					return;
				}

				entry.target.classList.add('in-view');
				currentObserver.unobserve(entry.target);
			});
		},
		{
			threshold: 0.2,
			rootMargin: '0px 0px -8% 0px'
		}
	);

	teamCards.forEach((card, index) => {
		card.style.transitionDelay = `${index * 220}ms`;
		observer.observe(card);
	});
});
