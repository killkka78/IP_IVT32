$(window).on('load', function(){
    initMobileMenu();
    initMenuScroll();
    initPopup();
    initScrollUpButton();
});

$(window).on('scroll', function() {
    toggleScrollUpButton();
});

function toggleScrollUpButton() {
    var TOP_OFFSET = 0;
    if ($('html').scrollTop() > $(window).height() - TOP_OFFSET) {
        $('#scrollUpArrow').addClass('visible');
    }
    else {
        $('#scrollUpArrow').removeClass('visible');
    }
}

function initMobileMenu() {
    $('#menuButton').on('click', function() {
        $('#menuButton').toggleClass('active');
        $('#menuContainer').toggleClass('active');
    });
}

function initPopup() {
    $('#subscribePopupButton').click(function() {
        $('#overlay').addClass('visible');
        $('#popupWindow').addClass('visible');
    });

    $('#closeButton').click(function() {
        $('#overlay').removeClass('visible');
        $('#popupWindow').removeClass('visible');
    });

    $('#popupWindow').click(function(event){
        if (event.target.id == 'popupWindow') {
            $('#overlay').removeClass('visible');
            $('#popupWindow').removeClass('visible');
        }
    });
}

function initScrollUpButton() {
    $('#scrollUpArrow').click(function() {
        var topOffset = $('#about').offset().top;   
        $('html').animate({
            scrollTop: topOffset
        }, 1000);
    });
}

function initMenuScroll() {
    $('#menuContainer .menu_link').on('click', function(event) {
        var section = $(this.hash);
        if (!section.length) {
            return;
        }

        event.preventDefault();
        $('#menuButton, #menuContainer').removeClass('active');

        var headerHeight = $('.mobile_menu_background:visible').outerHeight() || 0;
        $('html, body').stop().animate({
            scrollTop: section.offset().top - headerHeight
        }, 600);
    });
}
