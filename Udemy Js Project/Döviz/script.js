const currencyFirst =document.getElementById('currencyFirst')
const currencySecond =document.getElementById('currencySecond')
const count =document.getElementById('count')
const equal =document.getElementById('equal')
const exchangeRate = document.getElementById('exchangeRate')


updateRate();

function updateRate(){
    fetch(`https://v6.exchangerate-api.com/v6/35c393d2523d7912fe32dde6/latest/${currencyFirst.value}`).then((res)=>res.json()).then((data)=>{
        console.log(data)
        const Rate=data.conversion_rates[currencySecond.value]


        exchangeRate.textContent=`1 ${currencyFirst.value} = ${Rate} ${currencySecond.value}`
        equal.textContent=(count.value * Rate).toFixed(2);

    })  
}

currencyFirst.addEventListener('change', updateRate );
currencySecond.addEventListener('change', updateRate );
count.addEventListener('input', updateRate );