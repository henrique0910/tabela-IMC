import { calcularImc, definirClassificacao } from './opc.js'

let trs = document.querySelectorAll('tbody tr')

for (let index = 0; index < trs.length; index++) {

    let tr = trs[index]
    let filhos = tr.children

    let altura = parseFloat(filhos[2].textContent)
    let peso = parseFloat(filhos[3].textContent)

    let resultado = calcularImc(peso, altura)

    let imc = filhos[4]
    imc.textContent = resultado.toFixed(1)

    let imcFinal = parseFloat(imc.textContent)

    definirClassificacao(imcFinal, filhos[5])
}