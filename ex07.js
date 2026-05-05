// Crie um for que mostre a tabuada do 7 x 1 até o 7 x 10.


let readline = require (`readline-sync`)

let conta = readline.questionFloat('Fale a tabuada que deseja saber?')

for (let i = 0; i <= 10; i++){
    console.log(` ${conta} x ${i} = ${conta * i}`)
}