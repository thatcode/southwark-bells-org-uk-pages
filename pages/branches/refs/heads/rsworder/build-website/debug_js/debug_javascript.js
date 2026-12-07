/* Determine and set the window width for diagnostics, both on load and on resize */
$('#debugWidth').text($(window).width() + "px");
$(window).resize(function() {
	$('#debugWidth').text($(window).width() + "px");
});
