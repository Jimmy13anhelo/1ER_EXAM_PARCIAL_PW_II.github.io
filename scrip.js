function calcular() {
    // 1. Capturamos los valores de los inputs usando los IDs
    var nota1 = parseFloat(document.getElementById('n1').value);
    var nota2 = parseFloat(document.getElementById('n2').value);
    var nota3 = parseFloat(document.getElementById('n3').value);
    var nota4 = parseFloat(document.getElementById('n4').value);
    var nota5 = parseFloat(document.getElementById('n5').value);

    // 2. Validación básica (por si dejan espacios vacíos)
    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4) || isNaN(nota5)) {
        alert("Por favor, ingresa las 5 notas para continuar.");
        return;
    }

    // 3. Operación matemática: Sumar y dividir
    var promedio = (nota1 + nota2 + nota3 + nota4 + nota5) / 5;

    // 4. Lógica de estados según la nota
    var estado = "";
    var colorCaja = "";

    if (promedio >= 18 && promedio <= 20) {
        estado = "Excelente";
        colorCaja = "#d4edda"; // Verde claro
    } else if (promedio >= 14 && promedio < 18) {
        estado = "Bueno";
        colorCaja = "#d1ecf1"; // Azul claro
    } else if (promedio >= 11 && promedio < 14) {
        estado = "Regular";
        colorCaja = "#fff3cd"; // Amarillo claro
    } else {
        estado = "Malo";
        colorCaja = "#f8d7da"; // Rojo claro
    }

    // 5. Mostrar resultados en el HTML
    var divRes = document.getElementById('resultado');
    divRes.style.display = "block"; // Volvemos visible el div
    divRes.style.backgroundColor = colorCaja; // Cambiamos el color de fondo según la nota
    
    divRes.innerHTML = "<strong>Resultado:</strong> " + promedio.toFixed(2) + "<br>" +
                       "<strong>Estado:</strong> " + estado;
}