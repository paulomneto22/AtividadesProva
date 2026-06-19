let velocidade = 90
let multa = 0

if (velocidade > 80) {
    multa = (velocidade - 80) * 5
    console.log(`Você foi multado em R$${multa}`)
}