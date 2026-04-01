export function calcularImc (peso, altura) {
let imc = peso / (altura*altura)
return imc

}

export function definirClassificacao (imc, grauObesidade){
    if (imc < 18.5){
        grauObesidade.textContent = "ABAIXO DO PESO" 

    } else if (imc <= 24.9){
        grauObesidade.textContent = "PESO NORMAL" 
    }else if (imc <= 29.9){
        grauObesidade.textContent = "SOBREPESO"
    } else if (imc <= 34.9){ 
        grauObesidade.textContent = "OBESIDADE GRAU I"
    } else if (imc <= 39.9){ 
        grauObesidade.textContent = "OBESIDADE GRAU II"

    } else { 
        grauObesidade.textContent = "OBESIDADE GRAU III (MÓRBIDA)"

    }

}
