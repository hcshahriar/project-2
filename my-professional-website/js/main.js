document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Navigation Toggle
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const header = document.querySelector('.header');

    if (mobileNavToggle) {
        mobileNavToggle.addEventListener('click', () => {
            // This toggles a class on the header.
            // In a real app, this would also toggle the visibility of a mobile menu.
            // For this example, we'll just handle the hamburger animation.
            header.classList.toggle('nav-open');
            
            // To make this fully functional, you would absolutely position
            // the .nav-links below the header when .nav-open is active.
            // A CSS-only approach is often preferred for this.
        });
    }

    // 2. Smooth Scrolling for Anchor Links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Optional: Close mobile nav on link click
                if (header.classList.contains('nav-open')) {
                    header.classList.remove('nav-open');
                }
            }
        });
    });


    // 3. Scroll Animations using Intersection Observer API
    // This is more performant than listening to the scroll event.
    const scrollElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Unobserve after animation to save resources
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    scrollElements.forEach(el => {
        observer.observe(el);
    });

});