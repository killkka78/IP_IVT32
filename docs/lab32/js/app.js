$(window).on('load', function(){
    initMobileMenu();
    initSubscribePopup();
});

$(window).on('scroll', function() {
    toggleScrollUpButton();
});

function toggleScrollUpButton() {
    var TOP_OFFSET = 400;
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

function initSubscribePopup() {
    var popup = $('#overlay, #popupWindow');

    $('#subscribePopupButton').on('click', function() {
        popup.addClass('visible');
    });

    $('#closeButton').on('click', function() {
        popup.removeClass('visible');
    });

    popup.on('click', function(event) {
        if (event.target === this) {
            popup.removeClass('visible');
        }
    });
}
