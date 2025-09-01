const passwordButton = document.querySelector('.passwordButton')
const alertContainer = document.querySelector('.alertContainer')
const input = document.querySelector('input')
const faCopy = document.querySelector('.fa-copy')

passwordButton.addEventListener('click', createpassword)

faCopy.addEventListener('click', copypassword)

function copypassword() {



    if (input.value) {
        input.select();
        navigator.clipboard.writeText(input.value)
        alertContainer.classList.remove('active')

        setTimeout(() => {
            alertContainer.classList.add('active')
        }, 1000);
    }
}






function createpassword() {
    const passwordLenght = 14
    const characters = '0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    // console.log(characters[randomNum])

    let password = ''
    for (let index = 0; index < passwordLenght; index++) {
        const randomNum = Math.floor(Math.random() * characters.length)
        password += characters[randomNum]
    }

    input.value = password
    console.log(password)
}