$(function () {var lastScrollTop = 0;
  var $navbar = $('.desktop-header nav');

  $(window).scroll(function(event){
    var st = $(this).scrollTop();

    if (st > lastScrollTop) { // scroll down
      
      // use this is jQuery full is used
      $navbar.fadeOut()
      
      // use this to use CSS3 animation
      // $navbar.addClass("fade-out");
      // $navbar.removeClass("fade-in");
      
      // use this if no effect is required
      // $navbar.hide();
    } else { // scroll up
      
      // use this is jQuery full is used
      $navbar.fadeIn()
      
      // use this to use CSS3 animation
      // $navbar.addClass("fade-in");
      // $navbar.removeClass("fade-out");
      
      // use this if no effect is required
      // $navbar.show();
    }
    lastScrollTop = st;
  });
});


var elem = document.querySelector('.service-gride');
var flkty = new Flickity( elem, {
  // options
  cellAlign: 'right',
  contain: true ,
  freeScroll: true ,
  pageDots: false ,
  groupCells: true ,
  rightToLeft: true,
  draggable: true ,
  arrowShape: { 
    x0: 25,
    x1: 55, y1: 30,
    x2: 60, y2: 20,
    x3: 40
  }
});

var elem = document.querySelector('.pv-ss-gride');
var flkty = new Flickity( elem, {
  // options
  cellAlign: 'right',
  contain: true ,
  freeScroll: true ,
  pageDots: false ,
  groupCells: true ,
  rightToLeft: true,
  draggable: true ,
  arrowShape: { 
    x0: 25,
    x1: 55, y1: 30,
    x2: 60, y2: 20,
    x3: 40
  }
});


 
 
