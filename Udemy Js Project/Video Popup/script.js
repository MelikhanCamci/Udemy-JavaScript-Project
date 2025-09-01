const watchButton=document.querySelector('.watchButton')
const videoContainer=document.querySelector('.videoContainer')
const closeIcon=document.querySelector('.closeIcon')


watchButton.addEventListener('click', ()=>{
    videoContainer.classList.remove('active')
})

closeIcon.addEventListener('click',()=>{
    videoContainer.classList.add('active')
})