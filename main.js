// let nota = Number(prompt("Digite a sua nota: "));

// if (nota >= 6) {
//     //bloco de codigo -> true
//     alert("aprovado")
// } else if (nota >= 4 ) {
//     alert("recuperção")
// }
//  else { 
//     alert("reprovado")
// }

///////////////////////////////////////////////////////////////////////////////////////

// let idade = Number(prompt("Digite a sua idade: "))

// if (idade <= 12) {
//     alert("criança")
// } else if (idade <= 18) {
//     alert("adolescente")
// } else if (idade <= 60) {
//     alert("Adulto")
// } else {
//     alert("idoso")
// }

//////////////////////////////////////////////////////////////////////////////

// let preco = Number(prompt("Coloque o preço da compra: "))

// if (preco <= 100) {
//   alert(`não tem desconto vai ser ${preco}`)
// } 
// else if (preco <= 299.99) {
//     let desconto = preco * 0.1
//     let valor_final = preco - desconto
//     alert(`desconto de 10% o valor vai ser ${valor_final}`)
// } else if (preco <= 499.99) {
//     let desconto = preco * 0.2
//     let valor_final = preco - desconto
//     alert(`desconto de 20% o valor vai ser ${valor_final}`)
// } else {
//     let desconto = preco * 0.3
//     let valor_final= preco - desconto
//     alert(`desconto de 30% o valor vai ser ${valor_final}`)
// }

//////////////////////////////////////////////////////////////////////////////

// versão do lucas
// let desconto = 0
// let valor_total
// if (preco <= 100) {
//     alert("não tem desconto")
// } else if (preco <= 299.99) {
//     let desconto = preco * 0.1
//     let valor_total = valor - desconto
//     alert(`10% de desconto: ${valor_total}`)
// } else if (preco <= 499.99) {
//     let valor_total = valor * 0.8
//     alert(`20% de desconto ${valor_total}`)
// } else {
//     let valor_total = valor * 0.7
//     alert(`30% de desconto: ${valor_total}`)
// }


let valor_produto = Number(prompt("Digite o valor: "))
let desconto = Number(prompt("digite a porcentagem do desconto: "))

let desconto_convertido = desconto / 100
let desconto_produto = desconto_convertido * valor_produto
let valor_final = valor_produto - desconto_produto

alert(`o desconto vai ser ${desconto_produto}`)
alert(`o preço do produto vai ser ${valor_final}`)