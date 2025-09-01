const jokebutton=document.getElementById('jokebutton')

const joke=document.getElementById('joke')

const Apikey = 'k7vwS69BUTbB9ezNhcWL4Q==adGgXFggTzN0VouY'

const ApiUrl ='https://api.api-ninjas.com/v1/dadjokes'


const options={
    method:'GET',
    headers:{
        'X-Api-Key' : Apikey
    }
}

async function getjoke(){

    try{
    joke.textContent='Updating...'
    jokebutton.textContent='Loading'
    jokebutton.disabled=true
    const response = await fetch(ApiUrl,options)
    const data = await response.json()
    debugger 

    joke.textContent=data[0].joke 
    jokebutton.textContent='Tell Me A Joke'
    jokebutton.disabled=false
    }catch(error){
        joke.textContent='Try Again Later'
    }
    
}

jokebutton.addEventListener('click',getjoke)