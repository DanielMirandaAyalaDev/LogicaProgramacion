
// Solicitar tres números al usuario
let numero1 = Number(prompt("Ingresa el primer número:"));
let numero2 = Number(prompt("Ingresa el segundo número:"));
let numero3 = Number(prompt("Ingresa el tercer número:"));

// Validar si los tres números son iguales
if (numero1 === numero2 && numero2 === numero3) {
    console.log("Los tres números son iguales:", numero1, numero2, numero3);
} else {

    let mayor, centro, menor;

    // Identificar el número mayor, centro y menor
    if (numero1 >= numero2 && numero1 >= numero3) {
        mayor = numero1;

        if (numero2 >= numero3) {
            centro = numero2;
            menor = numero3;
        } else {
            centro = numero3;
            menor = numero2;
        }

    } else if (numero2 >= numero1 && numero2 >= numero3) {
        mayor = numero2;

        if (numero1 >= numero3) {
            centro = numero1;
            menor = numero3;
        } else {
            centro = numero3;
            menor = numero1;
        }

    } else {
        mayor = numero3;

        if (numero1 >= numero2) {
            centro = numero1;
            menor = numero2;
        } else {
            centro = numero2;
            menor = numero1;
        }
    }

    // Mostrar resultados
    console.log("Orden de mayor a menor:", mayor, centro, menor);
    console.log("Orden de menor a mayor:", menor, centro, mayor);
}
