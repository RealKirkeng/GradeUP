document.addEventListener('DOMContentLoaded', function () {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const answer = item.querySelector('.faq-answer');
            const icon = question.querySelector('i');

            if (item.classList.contains('active')) {
                item.classList.remove('active');
                answer.style.maxHeight = null;
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            } else {
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                    otherItem.querySelector('.faq-question i').classList.remove('fa-chevron-up');
                    otherItem.querySelector('.faq-question i').classList.add('fa-chevron-down');
                });

                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            }
        });
    });

    const fadeInSections = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    fadeInSections.forEach(section => {
        observer.observe(section);
    });

    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    const testimonials = document.querySelector('.testimonial-cards');
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');

    if (testimonials) {
        nextButton.addEventListener('click', () => {
            testimonials.scrollBy({ left: testimonials.offsetWidth, behavior: 'smooth' });
        });

        prevButton.addEventListener('click', () => {
            testimonials.scrollBy({ left: -testimonials.offsetWidth, behavior: 'smooth' });
        });
    }

    const accountTypeBoxes = document.querySelectorAll('.account-type-box');
    const privateForm = document.getElementById('private-form');
    const firmForm = document.getElementById('firm-form');

    if (accountTypeBoxes.length > 0) {
        accountTypeBoxes.forEach(box => {
            box.addEventListener('click', () => {
                accountTypeBoxes.forEach(b => b.classList.remove('active'));
                box.classList.add('active');

                if (box.dataset.form === 'private') {
                    privateForm.classList.add('active');
                    firmForm.classList.remove('active');
                } else {
                    privateForm.classList.remove('active');
                    firmForm.classList.add('active');
                }
            });
        });
    }
});
