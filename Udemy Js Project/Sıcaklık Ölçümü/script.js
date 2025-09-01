const celsius = document.getElementById('celsius')
const fahrenheit = document.getElementById('fahrenheit')
const kelvin = document.getElementById('kelvin')



function calculateTemp(event) {
    debugger;
    const currentValue = Number(event.target.value)

    switch (event.target.name) {
        case 'celsius':
            kelvin.value = currentValue+273.32
            fahrenheit.value = currentValue*1.8+32

            break;
        case 'fahrenheit':
             celsius.value = (currentValue-32)/1.8
             kelvin.value = (currentValue-32)/1.8 + 273.32

            break;
        case 'kelvin':
             celsius.value = currentValue - 273.32
             fahrenheit.value = (currentValue - 273.32) * 1.8 + 32
            break;
        default:
            break;
    }

}