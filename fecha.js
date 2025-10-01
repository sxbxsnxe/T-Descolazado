    function calcularDiasFaltantes(mes, dia) {
    const hoy = new Date();
    let proximo = new Date(hoy.getFullYear(), mes - 1, dia);

    if (proximo < hoy) {
        proximo = new Date(hoy.getFullYear() + 1, mes - 1, dia);
    }

    const diff = proximo - hoy;
    const dias = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return dias;
    }

    function mostrarContador() {
    const dias = calcularDiasFaltantes(4, 12); 
    const div = document.getElementById("contador-dias");
    div.textContent = `Faltan ${dias} día(s) para el cumpleaños de Lulu `;
    }

    document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("btn-calcular").addEventListener("click", mostrarContador);
    });
