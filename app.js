document.addEventListener("DOMContentLoaded", () => {
	const year = document.getElementById("year");
	const revealItems = document.querySelectorAll("[data-reveal]");
	const navLinks = document.querySelectorAll(".site-nav a");
	const sections = Array.from(document.querySelectorAll("main section[id]"));

	revealItems.forEach((item, index) => {
		item.style.setProperty("--reveal-delay", `${index * 110}ms`);
	});

	if (year) {
		year.textContent = new Date().getFullYear();
	}

	const revealObserver = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					revealObserver.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.16 }
	);

	revealItems.forEach((item) => revealObserver.observe(item));

	const setActiveLink = () => {
		const offset = window.innerHeight * 0.35;
		let currentId = sections[0]?.id;

		sections.forEach((section) => {
			if (window.scrollY + offset >= section.offsetTop) {
				currentId = section.id;
			}
		});

		navLinks.forEach((link) => {
			const isActive = link.getAttribute("href") === `#${currentId}`;
			link.classList.toggle("is-active", isActive);
		});
	};

	setActiveLink();
	window.addEventListener("scroll", setActiveLink, { passive: true });

	const heroLinks = document.querySelectorAll(".hero-actions .button");
	heroLinks.forEach((link, index) => {
		link.style.animation = `float 6s ease-in-out ${index * 180}ms infinite`;
	});
});