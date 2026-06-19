let consumoKwh = 500;
let fatorPotencia = 0.93

if (fatorPotencia < 0.92){
    console.log(`Alerta: Fator de Potência Critico.`)
}

else if(fatorPotencia >= 0.92 && consumoKwh < 500) {
    console.log(`Você ganhou a classificação Selo Verde!`)
}

else if(consumoKwh >= 500 && consumoKwh < 1000){
    console.log(`Você ganhou a classificação Selo Amarelo!`)
}

else if (consumoKwh > 1000){
    console.log(`Você ganhou a classificação Selo Vermelho!`)
}