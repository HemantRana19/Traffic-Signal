let lights = document.querySelectorAll('.light')
console.log(lights)

let currentLight = 0

lights[currentLight].classList.add('active')
setInterval(()=>{
    changeLight()
},3000)

const changeLight=()=>{
    lights[currentLight].classList.remove('active')
    currentLight++
    if(currentLight > 2){
        currentLight = 0
    }

    lights[currentLight].classList.add('active')
}


