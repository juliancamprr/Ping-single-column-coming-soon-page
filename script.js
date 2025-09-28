const buttonNotify = document.getElementById('buttonnotify')
const messagerr = document.getElementById('messagerr')
const inputemail = document.getElementById('email')

const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

buttonNotify.addEventListener('click', function(){
    const emailInput = inputemail.value.trim()

    const valid = regex.test(emailInput)

    if (!valid) {
        messagerr.style.display = 'block'
    } else {
        messagerr.style.display = 'none'
    }
});