const accordions = document.querySelectorAll('.accordion')


accordions.forEach((accordion)=>{
    const accordionButton = accordion.querySelector('.accordionButton')
    accordionButton.addEventListener('click',()=>{
        accordion.querySelector('.minusIcon').classList.toggle('active')
        accordion.querySelector('.plusIcon').classList.toggle('active')
        accordion.querySelector('.accordionText').classList.toggle('active')

    })
}) 














// bars.addEventListener('click',()=>{
//     sidebar.classList.toggle('showsidebar')
// })

// x.addEventListener('click',() =>{

//     sidebar.classList.remove('showsidebar')
// })
