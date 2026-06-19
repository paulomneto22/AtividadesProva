function converterMinutos(minutos) {
    let horas = 0; 
    while (minutos >= 60) {
        horas++;
        minutos -= 60;
    }
    return `${horas} horas e ${minutos} minutos`;
}
let resultado = converterMinutos(135);
console.log(resultado);







