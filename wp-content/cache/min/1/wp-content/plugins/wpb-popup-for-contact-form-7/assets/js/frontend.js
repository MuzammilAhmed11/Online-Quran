+(function($) {
    "use strict";
    $(document).on("click", ".wpb-pcf-form-fire", function(e) {
        e.preventDefault();
        var button = $(this),
            id = button.attr('data-id'),
            post_id = button.attr('data-post_id'),
            form_style = button.attr('data-form_style') ? !0 : !1,
            allow_outside_click = button.attr('data-allow_outside_click') ? !0 : !1,
            width = button.attr('data-width');
        wp.ajax.send({
            data: {
                action: 'wpb_pcf_fire_contact_form',
                pcf_form_id: id,
                wpb_pcf_post_id: post_id,
                wpb_pcf_fire_popup_nonce: WPB_PCF_Vars.nonce
            },
            beforeSend: function(xhr) {
                button.addClass('wpb-pcf-btn-loading')
            },
            success: function(res) {
                button.removeClass('wpb-pcf-btn-loading');
                Swal.fire({
                    html: res,
                    showConfirmButton: !1,
                    customClass: {
                        container: 'wpb-pcf-form-style-' + form_style,
                    },
                    padding: '30px',
                    width: width,
                    showCloseButton: !0,
                    allowOutsideClick: allow_outside_click,
                    backdrop: !0,
                });
                if (typeof wpcf7.initForm === 'function') {
                    wpcf7.initForm($('.wpcf7-form'))
                }
                if (typeof wpcf7.init === 'function') {
                    document.querySelectorAll(".wpb-pcf-wpcf7-form > .wpcf7 > form").forEach(function(e) {
                        return wpcf7.init(e)
                    })
                }
                if (typeof turnstile !== "undefined") {
                    var cf_turnstile_id = $($.parseHTML(res)).find('.cf-turnstile').attr('id');
                    if (document.getElementById(cf_turnstile_id)) {
                        setTimeout(function() {
                            turnstile.render('#' + cf_turnstile_id)
                        }, 10)
                    }
                }
                if (typeof initDragDrop === "function") {
                    window.initDragDrop()
                }
                if (typeof recaptchaCallback === "function") {
                    recaptchaCallback()
                }
                if (typeof wpcf7cf !== 'undefined') {
                    wpcf7cf.initForm($('.wpcf7-form'))
                }
                $("[name='_wpcf7_container_post']").val(post_id);
                if (typeof countrySelect !== 'undefined') {
                    $(".wpcf7-countrytext").countrySelect({})
                }
                var WPCF7PhoneText = $($.parseHTML(res)).find(".wpcf7-phonetext").length;
                if (typeof intlTelInput !== 'undefined' && WPCF7PhoneText) {
                    $(".wpcf7-phonetext").intlTelInput({
                        autoPlaceholder: "off",
                        hiddenInput: "full_number",
                        nationalMode: !1,
                    })
                }
                if (typeof wpa_add_honeypot_field == 'function') {
                    wpa_add_honeypot_field()
                }
                if (typeof wpae_add_honeypot_field == 'function') {
                    wpae_add_honeypot_field()
                }
                if (typeof wpb_pcf_on_cf7_form_init === "function") {
                    wpb_pcf_on_cf7_form_init()
                }
            },
            error: function(error) {
                alert(error)
            }
        })
    })
})(jQuery)