var formulario = document.getElementById("cotizarVehiculo");

function Calcular() {

    var nombre = formulario.nombre.value;
    var correo = formulario.correo.value;
    var marca = formulario.marca.value;
    var financiamiento = formulario.financiamiento.value;

    var total = 0;

    if (marca == "HONDA") {
        total = 350000;
    }
    else if (marca == "NISSAN") {
        total = 300000;
    }
    else if (marca == "TOYOTA") {
        total = 380000;
    }
    else if (marca == "MAZDA") {
        total = 370000;
    }
    else if (marca == "HYUNDAI") {
        total = 290000;
    }
    else if (marca == "KIA") {
        total = 310000;
    }
    else if (marca == "MITSUBISHI") {
        total = 330000;
    }
    else if (marca == "SUZUKI") {
        total = 260000;
    }
    else {
        alert("Selecciona una marca del vehículo");
        return;
    }


    if (formulario.aire.checked) {
        total += 8000;
    }
    if (formulario.gps.checked) {
        total += 5000;
    }
    if (formulario.seguro.checked) {
        total += 12000;
    }
    if (formulario.quemacocos.checked) {
        total += 15000;
    }
    if (formulario.camaraTrasera.checked) {
        total += 7000;
    }
    if (formulario.camaraFrontal.checked) {
        total += 7000;
    }

    if (financiamiento == "credito") {
        total = total + (total * 0.16); 
    }
    else if (financiamiento != "contado") {
        alert("Selecciona un tipo de financiamiento");
        return;
    }

    document.getElementById("resultado").innerHTML = 
    `
        <h3>Cotización generada</h3>
        <p><strong>Nombre: </strong>${nombre}</p>
        <p><strong>Correo: </strong>${correo}</p>
        <p><strong>Marca seleccionada: </strong>${marca}</p>
        <p><strong>Financiamiento: </strong>${financiamiento}</p>
        <p><strong>Total estimado: </strong>$${total.toLocaleString()}</p>
    `;
}
