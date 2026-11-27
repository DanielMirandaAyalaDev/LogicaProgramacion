
const boton = document.getElementById("btnOrdenar");

boton.addEventListener("click", function() {

    // Obtener los valores de los inputs
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);
    let numero3 = Number(document.getElementById("numero3").value);

    let resultados = document.getElementById("resultados");

    // Validar campos vacíos
    if (
        document.getElementById("numero1").value === "" ||
        document.getElementById("numero2").value === "" ||
        document.getElementById("numero3").value === ""
    ) {
        resultados.innerHTML = "<p>Debes ingresar los tres números.</p>";
        return;
    }

    // Comprobar si los tres números son iguales
    if (numero1 === numero2 && numero2 === numero3) {

        resultados.innerHTML = `
            <h2>¡Los números son iguales!</h2>
            <div class="resultado">${numero1}, ${numero2}, ${numero3}</div>
        `;

        return;
    }

    let mayor, centro, menor;

    // Identificar el número mayor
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

    // Mostrar resultados en la misma página
    resultados.innerHTML = `
        <h2>Resultados</h2>

        <h3>Mayor a menor:</h3>
        <div class="resultado">
            ${mayor}, ${centro}, ${menor}
        </div>

        <h3>Menor a mayor:</h3>
        <div class="resultado">
            ${menor}, ${centro}, ${mayor}
        </div>

        <h3>Número mayor:</h3>
        <p>${mayor}</p>

        <h3>Número del centro:</h3>
        <p>${centro}</p>

        <h3>Número menor:</h3>
        <p>${menor}</p>
    `;
});
