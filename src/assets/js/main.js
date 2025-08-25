/*  ---------------------------------------------------
    Template Name: Sona
    Description: Sona Hotel Html Template
    Author: Colorlib
    Author URI: https://colorlib.com
    Version: 1.0
    Created: Colorlib
---------------------------------------------------------  */

'use strict';
/*------------------
    Preloader
--------------------*/
$(window).on('load', function () {
    $(".loader").fadeOut();
    $("#preloder").delay(200).fadeOut("slow");
})

//Offcanvas Menu
$(".canvas-open").on('click', function () {
    $(".offcanvas-menu-wrapper").addClass("show-offcanvas-menu-wrapper");
    $(".offcanvas-menu-overlay").addClass("active");
});

$(".canvas-close, .offcanvas-menu-overlay").on('click', function () {
    $(".offcanvas-menu-wrapper").removeClass("show-offcanvas-menu-wrapper");
    $(".offcanvas-menu-overlay").removeClass("active");
});

// Search model
$('.search-switch').on('click', function () {
    $('.search-model').fadeIn(400);
});

$('.search-close-switch').on('click', function () {
    $('.search-model').fadeOut(400, function () {
        $('#search-input').val('');
    });
});

/*------------------
    Navigation
--------------------*/
$(".mobile-menu").slicknav({
    prependTo: '#mobile-menu-wrap',
    allowParentLinks: true
});

/*------------------
    Hero Slider
--------------------*/
$(document).ready(function() {
    $(".hero-slider").owlCarousel({
        loop: true,
        margin: 0,
        items: 1,
        dots: true,
        animateOut: 'fadeOut',
        animateIn: 'fadeIn',
        smartSpeed: 1200,
        autoHeight: false,
        autoplay: true,
        mouseDrag: false
    });
});

/*------------------
    Background Set (MOVED TO AFTER OWL CAROUSEL)
--------------------*/
setTimeout(function() {
    $('.set-bg').each(function () {
        var bg = $(this).data('setbg');
        $(this).css('background-image', 'url(' + bg + ')');
        console.log('Background set:', bg);
    });
}, 1000); // Delay de 1 segundo

/*------------------------
    Testimonial Slider
----------------------- */
$(".testimonial-slider").owlCarousel({
    items: 1,
    dots: false,
    autoplay: true,
    loop: true,
    smartSpeed: 1200,
    nav: true,
    navText: ["<i class='arrow_left'></i>", "<i class='arrow_right'></i>"]
});

/*------------------
    Magnific Popup
--------------------*/
$('.video-popup').magnificPopup({
    type: 'iframe'
});

/*------------------
    Date Picker
--------------------*/
$(document).ready(function() {
    $(".date-input").datepicker({
        minDate: 0,
        dateFormat: 'dd MM, yy'
    });
});

/*------------------
    Nice Select
--------------------*/
$(document).ready(function() {
    $("select").niceSelect();
});

/*------------------
    Hero Slider Fix (APENAS para o hero)
--------------------*/
function initializeHeroSliderFix() {
    // Aplicar backgrounds MANUALMENTE para o hero
    $('.hero-slider .hs-item').each(function() {
        var bg = $(this).data('setbg');
        if (bg) {
            $(this).css({
                'background-image': 'url(' + bg + ')',
                'background-size': 'cover',
                'background-position': 'center',
                'background-repeat': 'no-repeat'
            });
        }
    });
    
    // Reinicializar o carousel do hero
    if (typeof $.fn.owlCarousel !== 'undefined') {
        // Destruir se já existir
        if ($('.hero-slider').data('owl.carousel')) {
            $('.hero-slider').trigger('destroy.owl.carousel');
        }
        
        // Inicializar novamente
        $(".hero-slider").owlCarousel({
            loop: true,
            margin: 0,
            items: 1,
            dots: true,
            animateOut: 'fadeOut',
            animateIn: 'fadeIn',
            smartSpeed: 1200,
            autoHeight: false,
            autoplay: true,
            mouseDrag: false
        });
    }
}

// Executar após tudo carregar
$(window).on('load', function() {
    // Delay para o Angular Material
    setTimeout(initializeHeroSliderFix, 2000);
    
    // Monitorar continuamente (para o Angular não remover)
    setInterval(function() {
        $('.hero-slider .hs-item').each(function() {
            var bg = $(this).data('setbg');
            var currentBg = $(this).css('background-image');
            
            if (bg && (!currentBg || currentBg === 'none')) {
                $(this).css('background-image', 'url(' + bg + ')');
            }
        });
    }, 1000);
});