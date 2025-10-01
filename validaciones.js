    function validarTelefono(tel) {
    const re = /^\d{10}$/;
    return re.test(tel);
    }

    function validarURL(url) {
    const re = /^(https?:\/\/)([\w-]+\.)+[\w-]{2,}(\/[\w-./?%&=]*)?$/;
    return re.test(url);
    }

    function validarPassword(pass) {
    const re = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    return re.test(pass);
    }

    function manejarValidaciones() {
    const tel = document.getElementById("telefono").value;
    const url = document.getElementById("url").value;
    const pass = document.getElementById("password").value;
    const resultadosDiv = document.getElementById("resultados-regex");

    const arr = [];
    arr.push(`Teléfono "${tel}": ${validarTelefono(tel) ? "válido ✅" : "inválido ❌"}`);
    arr.push(`URL "${url}": ${validarURL(url) ? "válida ✅" : "inválida ❌"}`);
    arr.push(`Contraseña: ${validarPassword(pass) ? "válida ✅" : "inválida ❌"}`);

    resultadosDiv.innerHTML = arr.map(r => `<p>${r}</p>`).join("");
    }

    document.getElementById("validar-btn").addEventListener("click", manejarValidaciones);
