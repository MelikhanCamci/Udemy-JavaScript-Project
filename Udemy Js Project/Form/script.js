const form = document.getElementById('form')
const password = document.getElementById('password')
const repassword = document.getElementById('repassword')
const alertMessage = document.querySelector('.alertMessage')
const alertTitle = document.getElementById('alertTitle')

let passwordMatch=false
let isValid = false

function validateForm(){
    isValid = form.checkValidity()
    console.log(isValid)
    if(!isValid){
        alertTitle.textContent='Tekrar Giriniz'
        alertTitle.style.color='red'
        alertMessage.style.borderColor='red'
        return
    }

    if(password.value == repassword.value){
        passwordMatch=true
        password.style.borderColor='green'
        repassword.style.borderColor='green'
    }
    else{
        passwordMatch=false
        alertTitle.textContent='şifreniz eşleşmiyo'
        alertTitle.style.color='red'
        alertMessage.style.borderColor='red'
        password.style.borderColor='red'
        repassword.style.borderColor='red'
        return
    }
    if(isValid && passwordMatch){
        alertTitle.textContent='Kayıt Olundu'
        alertTitle.style.color='green'
        alertMessage.style.borderColor='green'
    } 

}

function takeFormİnformation(){
    const user ={
        name:form.name.value,
        surname:form.surname.value,
        email:form.email.value,
        phone:form.phone.value,
        password:form.password.value,
        address:form.address.value
    }

    console.log(user)
}

function submitform(e){
    e.preventDefault();
    validateForm();

    if(isValid && passwordMatch){
        takeFormİnformation()
    }
}

form.addEventListener('submit',submitform)






