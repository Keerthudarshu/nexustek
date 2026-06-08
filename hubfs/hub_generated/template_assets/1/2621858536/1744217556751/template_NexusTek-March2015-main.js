$(function() {

    /** 
     * Mobile Nav
     *
     * Hubspot Standard Toggle Menu
     */

    $('.custom-menu-primary').addClass('js-enabled');

    /* Mobile button with three lines icon */
    $('.custom-menu-primary .hs-menu-wrapper').before('<div class="mobile-trigger"><i></i></div>');

    /* Uncomment for mobile button that says 'MENU' 
        $('.custom-menu-primary .hs-menu-wrapper').before('<div class="mobile-trigger">MENU</div>');
    */

    $('.custom-menu-primary .flyouts .hs-item-has-children > a').after(' <div class="child-trigger"><i></i></div>');
    $('.mobile-trigger').click(function() {
        $(this).next('.custom-menu-primary .hs-menu-wrapper').slideToggle(250);
        $('body').toggleClass('mobile-open');
        $('.child-trigger').removeClass('child-open');
        $('.hs-menu-children-wrapper').slideUp(250);
        return false;
    });

    $('.child-trigger').click(function() {
        $(this).parent().siblings('.hs-item-has-children').find('.child-trigger').removeClass('child-open');
        $(this).parent().siblings('.hs-item-has-children').find('.hs-menu-children-wrapper').slideUp(250);
        $(this).next('.hs-menu-children-wrapper').slideToggle(250);
        $(this).next('.hs-menu-children-wrapper').children('.hs-item-has-children').find('.hs-menu-children-wrapper').slideUp(250);
        $(this).next('.hs-menu-children-wrapper').children('.hs-item-has-children').find('.child-trigger').removeClass('child-open');
        $(this).toggleClass('child-open');
        return false;
    });

});


$(window).scroll(function() {
    var distanceY = window.pageYOffset || document.documentElement.scrollTop,
        shrinkOn = 300,
        body = document.querySelector(".header-container");
    if ($(this).scrollTop() > 10) {
        $('.header-container').addClass("smaller");
    } else {
        $('.header-container').removeClass("smaller");
    }
});


//back to top
$('.footer-container-wrapper').after('<a id="back-to-top" href="#top"><span></span></a>');
$("#back-to-top").hide();

$(window).scroll(function() {
    if ($(window).scrollTop() > 100) {
        $("#back-to-top").fadeIn(800);
    } else {
        $("#back-to-top").fadeOut(800);
    }
});
//back to top
$("#back-to-top").click(function() {
    $('body,html').animate({
        scrollTop: 0
    }, 800);
    return false;
});




$(function() {


    $('.custom-header-top-group').addClass('mobile');

    $('.custom-header-top-group').before('<div class="top-trigger"><i></i></div>');

    $('.top-trigger').click(function() {
        $(this).next('.custom-header-top-group').slideToggle(100);
        $('body').toggleClass('top-mobile-open');
    });

});

// Custom Banner
var bannerImage = $('.banner-image img').attr('src');
$('.custom-banner').css('background-image', 'url(' + bannerImage + ')');
$('.banner-image').closest('.row-fluid-wrapper').remove();