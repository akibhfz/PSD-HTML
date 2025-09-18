jQuery(document).ready(function () {

	// STICKY MENU==============//

	$(".js--services-section").waypoint(function (direction) {
		if (direction == "down") {
			$(".navbar").addClass("sticky");
		} else {
			$(".navbar").removeClass("sticky");
		}
	});



	// MIXITUP (PORTFOLIO SECTION)========

	var mixer = mixitup('.portfolio-mixitup');
});


// SMO0TH SCROLL FOR IE/ EDGE /SAFARI

$("a").on('click', function (event) {

	if (this.hash !== "") {
		event.preventDefault();

		var hash = this.hash;

		$('html, body').animate({
			scrollTop: $(hash).offset().top
		}, 800, function () {
			window.location.hash = hash;
		});
	}
});

function openNav() {
	document.getElementById("myNav").style.width = "100%";
}
function closeNav() {
	document.getElementById("myNav").style.width = "0%";
}

$(document).ready(function () {
	$('.owl-carousel').owlCarousel({
		margin: 15,
		items: 3,
		loop: true,
		autoplay: true,
		autoplayTimeout: 2000,
		responsive: {
			0: {
				items: 1
			},
			768: {
				items: 1
			},
			1000: {
				items: 2
			},
			1200: {
				items: 3
			},
			1980: {
				items: 3
			}
		}
	});
});
