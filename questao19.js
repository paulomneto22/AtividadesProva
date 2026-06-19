let numero = 2;
let encontrados = 0;

while (encontrados < 5) {
    let primo = true

    for (let i = 2; i < numero; i++){
        if (numero % i === 0)
            primo = false;
        break;

    }

    if (primo){
        console.log(numero)
        encontrados++
    }
        
    numero++
}



