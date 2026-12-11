if ($("#tab1default").hasClass("active")) {
    $('.nav-tabs li a[href="#tab1default"]').addClass("active");
}
$(".resetVerify a").removeClass("active");

jQuery('a[href="#tab2default"]').click(function() {
    jQuery('#tab2default').removeClass('active show').addClass('active show');
    jQuery('#tab2default').siblings().removeClass('active show')
})

jQuery('a[href="#tab1default"]').click(function() {
    jQuery('#tab1default').removeClass('active show').addClass('active show');
    jQuery('#tab1default').siblings().removeClass('active show')
})

jQuery('a[href="#tab3default"]').click(function() {
    jQuery('#tab3default').removeClass('active show').addClass('active show');
    jQuery('#tab3default').siblings().removeClass('active show')
})
$(".merge_field_div button").click(function(){
    $(".show_dial_code_option").toggleClass("show");
  });
$("#ul_dial_codeMobile").click(function(){
    $(".show_dial_code_option").removeClass("show");
  });

$("#ul_dial_codeMobile_otp").click(function(){
        $(".show_dial_code_option").removeClass("show");
});