// template_bwbpuxg
// service_niiilke
// L_fAVkqkbLe-6mnXh

function contact(event) {
    event.preventDefault();
    emailjs
    .sendForm(
        'service_niiilke',
        'template_bwbpuxg',
        event.target,
        'L_fAVkqkbLe-6mnXh'
    ).then(() => {
        console.log("this worked1")
})

}