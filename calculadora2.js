function btn1() {
let input = document.getElementById("input")
let valor = input.value
input.value+="1"

}

function btn2() {
let input = document.getElementById("input")
let valor = input.value
input.value+= "2"

}

function btn3() {
let input = document.getElementById("input")
let valor = input.value
input.value+= "3"

}

function btn4() {
let input = document.getElementById("input")
let valor = input.value
input.value+= "4"

}

function btn5() {
let input = document.getElementById("input")
let valor = input.value
input.value+= "5"

}

let numero1 = 0
let numero2 = 0
let operacao = ""

function somar() {
    numero1=Number(input.value)
    operacao="somar"
    input.value=""
}

function multiplicar() {
    numero1 = Number(input.value)
    operacao="multiplicar"
    input.value=""
}

function resultado() {

    numero2= Number(input.value)

    if(operacao=="somar") {
        input.value= numero1 + numero2
    }

    else if (operacao=="multiplicar") {
        input.value= numero1 * numero2
    }

}

