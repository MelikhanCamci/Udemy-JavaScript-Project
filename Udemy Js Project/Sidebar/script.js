const bars = document.querySelector('.fa-bars')
const sidebar = document.querySelector('.Sidebar')
const x = document.querySelector('.fa-x')

bars.addEventListener('click',()=>{
    sidebar.classList.toggle('showsidebar')
})

x.addEventListener('click',() =>{

    sidebar.classList.remove('showsidebar')
})
