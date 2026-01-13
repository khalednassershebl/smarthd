// Wait for DOM to be ready
$(document).ready(function() {
    
    // Initialize WOW.js for animations
    if (typeof WOW !== 'undefined') {
        new WOW().init();
    }

    // Smooth scroll for navigation links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });

    // Add active class to nav link on scroll
    $(window).on('scroll', function() {
        var scrollPos = $(window).scrollTop() + 100;
        
        $('a[href^="#"]').each(function() {
            var currLink = $(this);
            var refElement = $(currLink.attr('href'));
            
            if (refElement.length && refElement.position().top <= scrollPos && refElement.position().top + refElement.height() > scrollPos) {
                $('a[href^="#"]').removeClass('active');
                currLink.addClass('active');
            }
        });
    });

    // Header scroll effect - only add scrolled class when not on hero section
    $(window).on('scroll', function() {
        var heroHeight = $('.hero-section').height();
        if ($(window).scrollTop() > heroHeight - 100) {
            $('.header').addClass('scrolled');
        } else {
            $('.header').removeClass('scrolled');
        }
    });

    // Portfolio filter (MixItUp)
    if (typeof mixitup !== 'undefined' && $('.portfolio-grid').length) {
        var mixer = mixitup('.portfolio-grid', {
            selectors: {
                target: '.portfolio-item'
            },
            animation: {
                duration: 300
            }
        });
    }

    // LightGallery initialization
    if (typeof lightGallery !== 'undefined' && $('[data-lightbox="portfolio"]').length) {
        $('[data-lightbox="portfolio"]').lightGallery({
            selector: 'this',
            download: false,
            counter: false
        });
    }

    // Counter animation
    function animateCounter() {
        $('.stat-number').each(function() {
            var $this = $(this);
            var countTo = $this.attr('data-count');
            
            if (!$this.hasClass('counted')) {
                $this.addClass('counted');
                
                if (typeof $.fn.countTo !== 'undefined') {
                    $this.countTo({
                        from: 0,
                        to: countTo,
                        speed: 2000,
                        refreshInterval: 50
                    });
                } else {
                    // Fallback animation
                    var counter = 0;
                    var increment = countTo / 50;
                    var timer = setInterval(function() {
                        counter += increment;
                        if (counter >= countTo) {
                            $this.text(countTo);
                            clearInterval(timer);
                        } else {
                            $this.text(Math.floor(counter));
                        }
                    }, 40);
                }
            }
        });
    }

    // Trigger counter animation when in viewport
    var counterTriggered = false;
    $(window).on('scroll', function() {
        if (!counterTriggered && $('.stat-number').length) {
            var elementTop = $('.about-stats').offset().top;
            var elementBottom = elementTop + $('.about-stats').outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                animateCounter();
                counterTriggered = true;
            }
        }
    });

    // Check on page load if stats are already visible
    if ($('.stat-number').length) {
        var elementTop = $('.about-stats').offset().top;
        var elementBottom = elementTop + $('.about-stats').outerHeight();
        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();

        if (elementBottom > viewportTop && elementTop < viewportBottom) {
            animateCounter();
            counterTriggered = true;
        }
    }

    // Hero scroll button
    $('.hero-scroll').on('click', function() {
        $('html, body').animate({
            scrollTop: $('.hero-section').height()
        }, 1000);
    });

    // Contact form submission
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        // Simple form validation
        var isValid = true;
        $(this).find('input[required], textarea[required]').each(function() {
            if (!$(this).val().trim()) {
                isValid = false;
                $(this).addClass('error');
            } else {
                $(this).removeClass('error');
            }
        });

        if (isValid) {
            // Here you would typically send the form data to a server
            alert('شكراً لرسالتك! سنتواصل معك قريباً.');
            $(this)[0].reset();
        } else {
            alert('يرجى ملء جميع الحقول المطلوبة.');
        }
    });

    // Remove error class on input
    $('.form-control').on('input', function() {
        $(this).removeClass('error');
    });

    // Mobile menu toggle
    $('.navbar-toggler').on('click', function() {
        $(this).toggleClass('active');
    });

    // Close mobile menu when clicking on a link
    $('.navbar-nav .nav-link').on('click', function() {
        if ($(window).width() < 992) {
            $('.navbar-collapse').collapse('hide');
            $('.navbar-toggler').removeClass('active');
        }
    });

    // Portfolio item hover effect enhancement
    $('.portfolio-item').on('mouseenter', function() {
        $(this).find('.portfolio-image img').css('transform', 'scale(1.1)');
    }).on('mouseleave', function() {
        $(this).find('.portfolio-image img').css('transform', 'scale(1)');
    });

    // Team card hover effect
    $('.team-card').on('mouseenter', function() {
        $(this).find('.team-image img').css('transform', 'scale(1.1)');
    }).on('mouseleave', function() {
        $(this).find('.team-image img').css('transform', 'scale(1)');
    });

    // Set active nav link on page load
    var hash = window.location.hash;
    if (hash) {
        $('a[href="' + hash + '"]').addClass('active');
    } else {
        $('a[href="#home"]').addClass('active');
    }

    // Lazy load images (simple implementation)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
});

