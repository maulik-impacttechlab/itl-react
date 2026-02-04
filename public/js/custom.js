(function ($) {
    "use strict";
var ww = document.body.clientWidth,	wh = document.body.clientHeight; 
var mobilePort = 1024, ipadView = 1024, wideScreen = 1600;
sliderArrowWidth();

//Mobile Menu
$('.mobile-menu-icon').click(function(){
	$(this).toggleClass('open');
	$("body").toggleClass('menu-open');
});

$(".mobile-menu .main-menu > li > a").each(function() {
	if ($(this).next().length) {
		$(this).parent().addClass("has-sub-menu");
	};
})

var $offCanvasNav = jQuery('.mobile-menu'),
    $offCanvasNavSubMenu = $offCanvasNav.find('.sub-menu');

$offCanvasNavSubMenu.parent().prepend('<span class="menu-expand"></span>');

$offCanvasNavSubMenu.slideUp();

$offCanvasNav.on('click', 'li a, li .menu-expand', function(e) {
    var $this = jQuery(this);
    if ( ($this.parent().attr('class').match(/\b(menu-item-has-children|has-children|has-sub-menu)\b/)) && ($this.attr('href') === '#' || $this.hasClass('menu-expand')) ) {
        e.preventDefault();
        if ($this.siblings('.sub-menu:visible').length){
            $this.parent('li').removeClass('active');
            $this.siblings('.sub-menu').slideUp();
        } else {
            $this.parent('li').addClass('active');
            $this.closest('li').siblings('li').removeClass('active').find('li').removeClass('active');
            $this.closest('li').siblings('li').find('.sub-menu:visible').slideUp();
            $this.siblings('.sub-menu').slideDown();
        }
    }
});


/*--
Industries Slider
---------------------------------------*/
// if($(".industries-slider").length){
// 	var industriesSlider = new Swiper('.industries-slider .swiper-container', {
// 	slidesPerView: 4,
// 	spaceBetween: 30,
// 		speed: 1100,
// 		loop: true,
// 		centeredSlides: false,
// 		simulateTouch: true,
// 		autoplay: {
// 			delay: 6000,
// 			disableOnInteraction: false,
// 		},	
// 	navigation: {
// 		nextEl: '.industries-slider-next',
// 		prevEl: '.industries-slider-prev',
// 	},
// 	pagination: {
// 	  el: ".swiper-pagination",
// 	  clickable: true,
// 	},
// 	breakpoints: {
// 	  767: {
// 		slidesPerView: 1,
// 		spaceBetween: 16,
// 		centeredSlides: false,
// 	  },
// 	  1023: {
// 		slidesPerView: 2,
// 		spaceBetween: 16,
// 		centeredSlides: true,
// 	  },
// 	  1169: {
// 		slidesPerView: 3,
// 	spaceBetween: 20,
// 	centeredSlides: true,
// 	  },
// 	  1280: {
// 		slidesPerView: 4,
// 	spaceBetween: 30,
// 	centeredSlides: false,
// 	  }
// 	}
// 	});
// }
// industriesBoxHeight();

// /*--
// Product Slider
// ---------------------------------------*/
// if($(".product-slider").length){
// 	var productSlider = new Swiper('.product-slider .swiper-container', {
// 	slidesPerView: 1,
// 	spaceBetween: 30,
// 		speed: 1100,
// 		loop: true,
// 		 centeredSlides: true,
// 		simulateTouch: true,
// 		autoplay: {
// 			delay: 6000,
// 			disableOnInteraction: false,
// 		},	
// 	navigation: {
// 		nextEl: '.product-slider-next',
// 		prevEl: '.product-slider-prev',
// 	},
// 	pagination: {
// 	  el: ".swiper-pagination",
// 	  clickable: true,
// 	}
// 	});
// }

// /*--
// Case Studies Slider
// ---------------------------------------*/
// if($(".case-studies-slider").length){
// 	var caseStudiesSlider = new Swiper('.case-studies-slider .swiper-container', {
// 	slidesPerView: 1,
// 	spaceBetween: 15,
// 		speed: 1100,
// 		loop: true,
// 		keyboard: true,
// 		lazy: true,
// 		simulateTouch: true,
// 		autoplay: {
// 			delay: 6000,
// 			disableOnInteraction: false,
// 		},
// 		pagination: {
// 	  el: ".swiper-pagination",
// 	  type: "progressbar",
// 	},	
// 	navigation: {
// 		nextEl: '.case-studies-slider-next',
// 		prevEl: '.case-studies-slider-prev',
// 	}
	
// 	});
// }

// /*--
// Center Slider
// ---------------------------------------*/
// if($(".center-slider").length){
// 	var centerSlider = new Swiper('.center-slider .swiper-container', {
// 	slidesPerView: 4,
// 	spaceBetween: 30,
// 		speed: 1100,
// 		loop: true,
// 		keyboard: true,
// 		centeredSlides: true,
// 		simulateTouch: true,
// 		autoplay: {
// 			delay: 6000,
// 			disableOnInteraction: false,
// 		},
// 	pagination: {
// 	  el: ".swiper-pagination",
// 	  type: "progressbar",
// 	},	
// 	navigation: {
// 		nextEl: '.center-slider-next',
// 		prevEl: '.center-slider-prev',
// 	},	
// 	breakpoints: {
// 	  767: {
// 		slidesPerView: 1,
// 		spaceBetween: 16,
// 		centeredSlides: false,
// 	  },
// 	  1023: {
// 		slidesPerView: 1,
// 		spaceBetween: 16,
// 	  },
// 	  1169: {
// 		slidesPerView: 1,
// 	spaceBetween: 20,
// 	  },
// 	  1280: {
// 		slidesPerView: 4,
// 	spaceBetween: 30,
// 	  }
// 	}
// 	});
// }

// /*--
// Center Slider Two Col
// ---------------------------------------*/
// if($(".center-slider-two-col").length){
//     var centerSliderTwoCol = new Swiper('.center-slider-two-col .swiper-container', {
//     slidesPerView: 2,
//     spaceBetween: 30,
//         speed: 1100,
//         loop: true,
//         keyboard: true,
//         centeredSlides: false,
//         simulateTouch: true,
//         autoplay: {
//             delay: 6000,
//             disableOnInteraction: false,
//         },
//     pagination: {
//       el: ".swiper-pagination",
//     },  
//     navigation: {
//         nextEl: '.center-slider-two-col-next',
//         prevEl: '.center-slider-two-col-prev',
//     },  
//     breakpoints: {
//       767: {
//         slidesPerView: 1,
//         spaceBetween: 16,
//         centeredSlides: false,
//       },
//       1023: {
//         slidesPerView: 1,
//         spaceBetween: 16,
//       },
//       1169: {
//         slidesPerView: 1,
//     spaceBetween: 20,
//       },
//       1280: {
//         slidesPerView: 2,
//     spaceBetween: 30,
//       }
//     }
//     });
// }

// /*--
// Case Studies Slider Two columns
// ---------------------------------------*/
// if($(".case-studies-two-col").length){
// 	var caseStudiesTwoCol = new Swiper('.case-studies-two-col .swiper-container', {
// 	slidesPerView: 2,
// 	spaceBetween: 30,
// 		speed: 1100,
// 		loop: true,
// 		keyboard: true,
// 		lazy: true,
// 		simulateTouch: true,
// 		autoplay: {
// 			delay: 6000,
// 			disableOnInteraction: false,
// 		},
// 		pagination: {
// 	  el: ".swiper-pagination",
// 	  type: "progressbar",
// 	},	
// 	navigation: {
// 		nextEl: '.case-studies-two-col-next',
// 		prevEl: '.case-studies-two-col-prev',
// 	},	
// 	breakpoints: {
// 	  767: {
// 		slidesPerView: 1,
// 		spaceBetween: 16,
// 	  },
// 	  1280: {
// 		slidesPerView: 2,
// 		spaceBetween: 30,
// 	  }
// 	}
	
// 	});
// }

// /*--
// Gallery Slider
// ---------------------------------------*/
// if($(".gallery-slider").length){
// 	var gallerySlider = new Swiper('.gallery-slider .swiper-container', {
// 	slidesPerView: 3,
// 	spaceBetween: 20,
// 		speed: 1100,
// 		loop: true,
// 		 centeredSlides: true,
// 		simulateTouch: true,
// 		autoplay: {
// 			delay: 1000,
// 			disableOnInteraction: false,
// 		},	
// 	navigation: false,
// 	pagination: false,	
// 	breakpoints: {
// 	  767: {
// 		slidesPerView: 2,
// 		spaceBetween: 16,
// 	  },
// 	  768: {
// 		slidesPerView: 3,
// 		spaceBetween: 20,
// 	  }
// 	}
// 	});
// }

/*--
        marquee
    ---------------------------------------*/
if(jQuery("#marqueeUP").length) {
$("#marqueeUP").marquee({
    direction: 'up',
    pausehover: true,
    spaceBetween:20
});
}

if(jQuery("#imgMarquee").length) {
$("#imgMarquee").marquee({
    direction: 'left',
    pausehover: true,
    spaceBetween:30,
	speed:20
});
}

/* added by Maulik */
/*--
        Menu tab
    ---------------------------------------*/
    // if(jQuery(".menu-tab-content-main").length) {
    //     jQuery('.menu-tab-content').hide();
    //     jQuery('.menu-tab-content:first-child').fadeIn(400);
    //     jQuery('ul.menu-tabs li:first-child .tab-text').addClass('active');
    //     jQuery('ul.menu-tabs .tab-text').click(function($){
    //         jQuery('ul.menu-tabs .tab-text').removeClass('active');
    //         jQuery(this).addClass('active');
    //         let currentTab = jQuery(this).attr('data-id');
    //         jQuery('.menu-tab-content').hide();
    //         jQuery('.menu-tab-content#'+currentTab).fadeIn(400);
    //         return false;
    //     });
    // }


/*--
        Technology tab
    ---------------------------------------*/
    // if(jQuery(".tab-content-main").length) {
    //     jQuery('.tab-content').hide();
    //     jQuery('.tab-content:first-child').fadeIn(600);
    //     jQuery('ul.tabs li:first-child .tab-text').addClass('active');
    //     jQuery('ul.tabs .tab-text').click(function($){
    //         jQuery('ul.tabs .tab-text').removeClass('active');
    //         jQuery(this).addClass('active');
    //         let currentTab = jQuery(this).attr('data-id');
    //         jQuery('.tab-content').hide();
    //         jQuery('.tab-content#'+currentTab).fadeIn(600);
    //         return false;
    //     });
    // }

	jQuery(document).ready(function ($) {

		if ($(".menu-tab-content-main").length) {
			$('.menu-tab-content').hide();
			$('.menu-tab-content:first-child').fadeIn(400);
			$('ul.menu-tabs li:first-child .tab-text').addClass('active');

			$('ul.menu-tabs').on('click', '.tab-text', function (e) {



				if ($(this).closest('a.service-link').length) {
					return; 
				}

				e.preventDefault();
				$('ul.menu-tabs .tab-text').removeClass('active');
				$(this).addClass('active');

				let currentTab = $(this).attr('data-id');
				$('.menu-tab-content').hide();
				$('.menu-tab-content#' + currentTab).fadeIn(400);
			});
		}

		/* -----------------------------
		* 2️⃣ Handle second tab group (tab-content-main)
		* ----------------------------- */
		if ($(".tab-content-main").length) {
			$('.tab-content').hide();
			$('.tab-content:first-child').fadeIn(600);
			$('ul.tabs li:first-child .tab-text').addClass('active');

			$('ul.tabs').on('click', '.tab-text', function (e) {

				// ✅ Allow link navigation (if wrapped in <a>)
				if ($(this).closest('a.service-link').length) {
					return; // let link click through
				}


				e.preventDefault();
				$('ul.tabs .tab-text').removeClass('active');
				$(this).addClass('active');

				let currentTab = $(this).attr('data-id');
				$('.tab-content').hide();
				$('.tab-content#' + currentTab).fadeIn(600);
			});
		}

		$('.menu-tabs.services-menu .tab-text').each(function () {
			let $tab = $(this);
			let tabId = $tab.attr('data-id');
			let $submenuDiv = $('#' + tabId);

			if (!$submenuDiv.length) return;

			if ($submenuDiv.find('ul').length === 0) {
				if ($tab.closest('a.service-link').length) return;

				let providedUrl = $tab.data('url');
				let label = $tab.find('.menu-text').text().trim();
				let slug = label.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
				let href = '';
				if(slug === 'uiux-design') {
					href = providedUrl ? providedUrl : '/ui-ux-graphic-design/';
				} else {
					href = providedUrl ? providedUrl : '/' + slug + '/';
				}

				$tab.wrap(`<a class="service-link" href="${href}" aria-label="${label}"></a>`);
			}
		});

	});

/* added by Maulik completed */
/*--
    faq
---------------------------------------*/
	if (jQuery(".accordion").length) {
		jQuery('.accordion .accordDetail').hide();
		jQuery('.our-services .accordion .faq-row:first-child() .accordDetail').show();
		jQuery('.our-services .accordion .faq-row:first-child()').addClass('active');
		jQuery('.accordion .accTrigger').click(function() {
			if (jQuery(this).parent('.faq-row').hasClass('active')) {
				jQuery(this).parent('.faq-row').removeClass('active');
				jQuery(this).next().slideUp();
			} else {
				if (jQuery('body').hasClass('desktop')) {
					jQuery('.accordion .faq-row').removeClass('active');
					jQuery('.accordion .accordDetail').slideUp();
				}
				jQuery(this).parent('.faq-row').addClass('active');
				jQuery(this).next().slideDown();
			}
			return false;
		});
	};



getWidth();
/*================= On Window Resize Start =================*/
$(window).bind('resize orientationchange', function() {
	getWidth();
	sliderArrowWidth();
	industriesBoxHeight();
});

function getWidth() {
	ww = document.body.clientWidth;
	if (ww > wideScreen) {
		$('body').removeClass('device').addClass('desktop widerDesktop');
	}
	if (ww > mobilePort && ww <= wideScreen) {
		$('body').removeClass('device widerDesktop').addClass('desktop');
	}
	if (ww <= mobilePort) {
		$('body').removeClass('desktop widerDesktop').addClass('device');
	}
	if (ww > 767 && ww < 1025) {
		$('body').addClass('ipad');
	} else {
		$('body').removeClass('ipad');
	}
	if (ww > 319 && ww < 768) {
		$('body').addClass('mobile');
	} else {
		$('body').removeClass('mobile');
	}
}


function sliderArrowWidth() {
	var slideWidth = $(".product-slider .swiper-slide").width();
	$(".product-arrow-wrap").width(slideWidth + 40); 
}

function industriesBoxHeight() {
	var industriesHeight = $(".industries-slider").height();
	$(".industries-slider-wrap").height(industriesHeight); 
}

})(jQuery);

/* added by Maulik */
// // Home banner word animation
// var words = document.getElementsByClassName('word');
// var wordArray = [];
// var currentWord = 0;

// /* timing controls */
// const CYCLE_MS      = 3800;
// const STAGGER       = 85; 
// const IN_BASE_DELAY = 180;

// function setUnderlineTo(activeWordEl) {
//   var svg = document.querySelector('.underline-svg');
//   var strong = document.querySelector('.home-bottom-heading strong');

//   if (!svg || !strong || !activeWordEl) return;


//   var wordWidth = activeWordEl.offsetWidth;

//   svg.style.width = wordWidth + 'px';

//   var computed = window.getComputedStyle(strong);
//   var align = (computed.textAlign || 'left').toLowerCase();

//   if (align === 'center') {

//     svg.style.left = '50%';
//     svg.style.right = '';
//     svg.style.transform = 'translate(-50%,100%)';
//   } else if (align === 'right') {

//     svg.style.right = '0';
//     svg.style.left = '';
//     svg.style.transform = 'translateY(100%)';
//   } else {
 
//     svg.style.left = '0';
//     svg.style.right = '';
//     svg.style.transform = 'translateY(100%)';
//   }

//   svg.style.opacity = '1';
// }

// words[currentWord].style.opacity = 1;
// for (var i = 0; i < words.length; i++) splitLetters(words[i]);

// // make the first word look "in" and size underline to it
// wordArray[0].forEach(function(letter){ letter.className = 'letter in'; });
// setUnderlineTo(words[currentWord]);

// function changeWord() {
//   var nextIndex = (currentWord === words.length - 1) ? 0 : currentWord + 1;
//   var nw = wordArray[nextIndex];
//   var nwParent = nw[0].parentElement;

//   for (var i = 0; i < words.length; i++) words[i].style.opacity = 0;

//   for (var i = 0; i < nw.length; i++) nw[i].className = 'letter behind';

//   nwParent.style.opacity = 1;

//   for (var i = 0; i < nw.length; i++) {
//     (function(i){
//       setTimeout(function(){
//         nw[i].className = 'letter in';
//       }, IN_BASE_DELAY + i * STAGGER);
//     })(i);
//   }

//   setUnderlineTo(nwParent);

//   currentWord = nextIndex;
// }

// function animateLetterOut(cw, i){
//   setTimeout(function(){ cw[i].className = 'letter out'; }, i * STAGGER);
// }
// function animateLetterIn(nw, i){
//   setTimeout(function(){ nw[i].className = 'letter in'; }, IN_BASE_DELAY + (i * STAGGER));
// }

// function splitLetters(word){
//   var content = word.innerHTML;
//   word.innerHTML = '';
//   var letters = [];
//   for (var i = 0; i < content.length; i++) {
//     var letter = document.createElement('span');
//     letter.className = 'letter';
//     letter.innerHTML = content.charAt(i);
//     word.appendChild(letter);
//     letters.push(letter);
//   }
//   wordArray.push(letters);
// }

// setInterval(changeWord, CYCLE_MS);

// keep width correct on resize and after fonts load
// window.addEventListener('resize', function(){ setUnderlineTo(words[currentWord]); });
// if (document.fonts && document.fonts.ready) {
//   document.fonts.ready.then(function(){ setUnderlineTo(words[currentWord]); });
// }

if (document.fonts) {
  document.fonts.ready.then(() => {
    document.body.classList.add('fonts-loaded');
  });
} else {

  window.addEventListener("load", () =>
    document.body.classList.add('fonts-loaded')
  );
}

/* added by Maulik completed */