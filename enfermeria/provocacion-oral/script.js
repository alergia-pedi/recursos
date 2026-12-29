
// =====================================
// 1. VARIABLES GENERALES
// =====================================

let catalogo = [];


// =====================================
// CATÁLOGO DE HOSPITALES
// =====================================

const hospitales = {

    granollers: {
        nombre: 'Hospital General de Granollers',
        logo: './hospitales/granollers.png',
        colorPrincipal: '#00257A',
        colorSecundario: '#5BC6E8'
    },

    vic: {
        nombre: 'Hospital Universitari de Vic',
        logo: './hospitales/vic.jpg',
        colorPrincipal: '#005F86',
        colorSecundario: '#000000'
    }

};


// =====================================
// 2. CARGAR EL CATÁLOGO
// =====================================

async function cargarCatalogo() {

    try {

        const respuesta = await fetch('./catalogo.json');

        if (!respuesta.ok) {
            throw new Error('No se pudo cargar el catálogo');
        }

        const datos = await respuesta.json();

        catalogo = datos.alimentos;

        console.log('Catálogo cargado:', catalogo.length, 'alimentos');

        // Crear el desplegable
        mostrarAlimentos();

    } catch (error) {

        console.error('Error al cargar el catálogo:', error);

    }
}


// =====================================
// 3. CREAR EL DESPLEGABLE
// =====================================

function mostrarAlimentos() {

    const selector = document.getElementById('alimento');

    // Eliminar opciones anteriores
    selector.innerHTML = '<option value="">Seleccionar alimento...</option>';

    catalogo.forEach(function(alimento) {

        const opcion = document.createElement('option');

        opcion.value = alimento.id;
        opcion.textContent = alimento.nombre;

        selector.appendChild(opcion);

    });

}


// =====================================
// 4. BUSCAR LA DOSIS DEL ALIMENTO
// =====================================

function obtenerDosis(alimento, edad) {

    if (alimento.tipo === 'manual') {
        return null;
    }

    // Buscar una regla que corresponda a la edad
    for (const regla of alimento.dosis) {

        if (
            regla.edadMenorQue !== undefined &&
            edad < regla.edadMenorQue
        ) {
            return regla.cantidad;
        }

        // Regla general, sin límite de edad
        if (regla.edadMenorQue === undefined) {
            return regla.cantidad;
        }

    }

    return null;

}


// =====================================
// 5. ACTUALIZAR LA DOSIS EN PANTALLA
// =====================================

function actualizarDosis() {

    const idAlimento = document.getElementById('alimento').value;

    const edad = parseFloat(document.getElementById('edad').value);

    const dosisTotal = document.getElementById('dosisTotal');

    const dosisManual = document.getElementById('dosisManual');

    const dosisIntroducida = document.getElementById('dosisIntroducida');

    // Si no se ha seleccionado alimento
    if (!idAlimento) {

        dosisTotal.textContent = '—';
        dosisManual.hidden = true;

        return;
    }

    // Buscar el alimento seleccionado
    const alimento = catalogo.find(function(item) {
        return item.id === idAlimento;
    });

    if (!alimento) {
    resultado.innerHTML = '<p class="empty-message">Alimento no encontrado.</p>';
    return;
}

    // Mostrar el campo manual para frutas
    if (alimento.tipo === 'manual') {

        dosisManual.hidden = false;

        const cantidad = parseFloat(dosisIntroducida.value);

        dosisTotal.textContent =
            dosisIntroducida.value !== '' && cantidad > 0
                ? cantidad + ' ' + alimento.unidad
                : 'Introducir dosis';

        return;
    }

    // Ocultar el campo manual
    dosisManual.hidden = true;

    // Comprobar que se ha introducido la edad
    if (isNaN(edad) || edad < 0) {

        dosisTotal.textContent = 'Introduce la edad';

        return;
    }

    // Calcular la dosis correspondiente
    const cantidad = obtenerDosis(alimento, edad);

    if (cantidad === null) {

        dosisTotal.textContent = 'Dosis no definida';

        return;
    }

    dosisTotal.textContent = cantidad + ' ' + alimento.unidad;

}


// =====================================
// 6. CONECTAR LOS CAMPOS
// =====================================

document.getElementById('alimento').addEventListener(
    'change',
    actualizarDosis
);

document.getElementById('edad').addEventListener(
    'input',
    actualizarDosis
);

document.getElementById('dosisIntroducida').addEventListener(
    'input',
    actualizarDosis
);


// =====================================
// 7. INICIAR LA APLICACIÓN
// =====================================

document.addEventListener('DOMContentLoaded', cargarCatalogo);


 // =====================================
 // 8. CONFIGURACIÓN DE LOS PROTOCOLOS
 // =====================================

const protocolo4 = [
    { fraccion: "1/12", porcentaje: 1 / 12 },
    { fraccion: "1/6", porcentaje: 1 / 6 },
    { fraccion: "1/4", porcentaje: 1 / 4 },
    { fraccion: "1/2", porcentaje: 1 / 2 }
];

const protocolo6 = [
    { fraccion: "1 %", porcentaje: 0.01 },
    { fraccion: "4 %", porcentaje: 0.04 },
    { fraccion: "10 %", porcentaje: 0.10 },
    { fraccion: "20 %", porcentaje: 0.20 },
    { fraccion: "30 %", porcentaje: 0.30 },
    { fraccion: "35 %", porcentaje: 0.35 }
];


// =====================================
// 9. CALCULAR Y MOSTRAR EL PROTOCOLO
// =====================================


function actualizarProtocolo() {

    const idAlimento = document.getElementById('alimento').value;
    const edad = parseFloat(document.getElementById('edad').value);
    const numeroTomas = document.getElementById('fracciones').value;
    const resultado = document.getElementById('resultado');

    if (!idAlimento) {
        resultado.innerHTML = '<p class="empty-message">Selecciona un alimento.</p>';
        return;
    }

    const alimento = catalogo.find(function(item) {
        return item.id === idAlimento;
    });

    let dosisTotal;

    if (alimento.tipo === 'manual') {
        dosisTotal = parseFloat(document.getElementById('dosisIntroducida').value);
    } else {
        if (isNaN(edad) || edad < 0) {
            resultado.innerHTML = '<p class="empty-message">Introduce la edad.</p>';
            return;
        }

        dosisTotal = obtenerDosis(alimento, edad);
    }

    if (dosisTotal === null || isNaN(dosisTotal) || dosisTotal <= 0) {
        resultado.innerHTML = '<p class="empty-message">Introduce una dosis total válida.</p>';
        return;
    }

    const protocolo = numeroTomas === "4" ? protocolo4 : protocolo6;
    const decimales = numeroTomas === "4" ? 0 : 1;

    let acumulado = 0;

    let tarjetas = '<div class="dose-cards">';

    protocolo.forEach(function(paso, indice) {

        const cantidad = dosisTotal * paso.porcentaje;
        acumulado += cantidad;

        const tiempo = indice * 30;
        const porcentaje = (paso.porcentaje * 100).toFixed(1);

        tarjetas += `
            <article class="dose-card">

                <div class="dose-card-number">
                    Toma ${indice + 1}
                </div>

                <div class="dose-card-amount">
                    ${cantidad.toFixed(decimales)} ${alimento.unidad}
                </div>

                <div class="dose-card-details">
                    <p>Fracción: ${paso.fraccion}</p>
                    <p>Porcentaje: ${porcentaje} %</p>
                    <p>Acumulada: ${acumulado.toFixed(decimales)} ${alimento.unidad}</p>
                    <p>Tiempo: ${tiempo} min</p>
                </div>

            </article>
        `;

    });

    tarjetas += '</div>';

    resultado.innerHTML = tarjetas;
}



// =====================================
// 10. ACTUALIZAR AL CAMBIAR LOS DATOS
// =====================================

document.getElementById('alimento').addEventListener(
    'change',
    actualizarProtocolo
);

document.getElementById('edad').addEventListener(
    'input',
    actualizarProtocolo
);

document.getElementById('dosisIntroducida').addEventListener(
    'input',
    actualizarProtocolo
);

document.getElementById('fracciones').addEventListener(
    'change',
    actualizarProtocolo
);


// =====================================
// 12. ACTUALIZAR LA MEDICACIÓN
// =====================================

document.getElementById('edad').addEventListener(
    'input',
    actualizarMedicacion
);

document.getElementById('peso').addEventListener(
    'input',
    actualizarMedicacion
);

document.getElementById('pesoDesconocido').addEventListener(
    'change',
    actualizarMedicacion
);
// Mostrar la medicación al abrir la aplicación
actualizarMedicacion();

/* =====================================
   11. CALCULAR MEDICACIÓN DE RESCATE
===================================== */

function actualizarMedicacion() {

    const edad = parseFloat(document.getElementById('edad').value);
    const peso = parseFloat(document.getElementById('peso').value);
    const pesoDesconocido = document.getElementById('pesoDesconocido').checked;

    const medicacion = document.getElementById('medicacion');

    // Comprobar que se ha introducido la edad
    if (isNaN(edad) || edad < 0) {
        medicacion.innerHTML = '<p class="empty-message">Introduce la edad para calcular la cetirizina.</p>';
        return;
    }

    // Calcular cetirizina según la edad
    let cetirizina;

    if (edad < 5) {
        cetirizina = 2.5;
    } else if (edad <= 9) {
        cetirizina = 5;
    } else {
        cetirizina = 10;
    }

    // Calcular adrenalina si conocemos el peso
    let adrenalina = '';

    if (!pesoDesconocido && !isNaN(peso) && peso > 0) {
        adrenalina = Math.min(peso * 0.01, 0.5).toFixed(2);
    }

    // Mostrar resultados
    medicacion.innerHTML = `
        <div class="medication-grid">

            <article class="dose-card">
                <div class="dose-card-number">Adrenalina IM</div>
                <div class="dose-card-amount">
                    ${adrenalina !== '' ? adrenalina + ' mg' : '________'}
                </div>
                <div class="dose-card-details">
                    <p>0,01 mg/kg</p>
                    <p>Máximo: 0,5 mg</p>
                </div>
            </article>

            <article class="dose-card">
                <div class="dose-card-number">Cetirizina</div>
                <div class="dose-card-amount">${cetirizina} mg</div>
                <div class="dose-card-details">
                    <p>Según edad</p>
                </div>
            </article>

        </div>
    `;
}


/* =====================================
   13. GESTIONAR PESO DESCONOCIDO
===================================== */

function actualizarEstadoPeso() {

    const pesoDesconocido = document.getElementById('pesoDesconocido').checked;
    const campoPeso = document.getElementById('peso');

    campoPeso.disabled = pesoDesconocido;
}

// Aplicar el estado inicial
actualizarEstadoPeso();

// Actualizar al cambiar la casilla
document.getElementById('pesoDesconocido').addEventListener(
    'change',
    actualizarEstadoPeso
);


/* =====================================
   14. GENERAR INFORME PDF
===================================== */

async function generarInformePDF() {

    // 1. Recuperar los datos del paciente
    const nombre = document.getElementById('nombre').value;
    const fecha = document.getElementById('fecha').value;
    const edad = parseFloat(document.getElementById('edad').value);
    const peso = parseFloat(document.getElementById('peso').value);
    const pesoDesconocido = document.getElementById('pesoDesconocido').checked;

    const idAlimento = document.getElementById('alimento').value;
    const numeroTomas = document.getElementById('fracciones').value;
  
    // Recuperar el hospital seleccionado
    const idHospital = document.getElementById('hospital').value;

    if (!idHospital || !hospitales[idHospital]) {
        alert('Selecciona un hospital antes de generar el informe.');
        return;
    }

    const hospital = hospitales[idHospital];

    
    // 2. Comprobar los datos necesarios
    if (!idAlimento || isNaN(edad) || edad < 0) {
        alert('Selecciona un alimento e introduce una edad válida.');
        return;
    }

    const alimento = catalogo.find(function(item) {
        return item.id === idAlimento;
    });

    if (!alimento) {
    dosisTotal.textContent = 'Alimento no encontrado';
    dosisManual.hidden = true;
    return;
}

    if (!alimento) {
        alert('No se ha podido identificar el alimento.');
        return;
    }

    // 3. Obtener la dosis total
    let dosisTotal;

    if (alimento.tipo === 'manual') {
        dosisTotal = parseFloat(document.getElementById('dosisIntroducida').value);
    } else {
        dosisTotal = obtenerDosis(alimento, edad);
    }

    if (dosisTotal === null || isNaN(dosisTotal) || dosisTotal <= 0) {
        alert('No hay una dosis total válida para generar el informe.');
        return;
    }

    // 4. Calcular las tomas
    const protocolo = numeroTomas === '4' ? protocolo4 : protocolo6;
    const decimales = numeroTomas === '4' ? 0 : 1;

    let acumulado = 0;
    let filas = '';

    protocolo.forEach(function(paso, indice) {

        const cantidad = dosisTotal * paso.porcentaje;
        acumulado += cantidad;

        filas += `
            <tr>
                <td>${indice + 1}</td>
                <td>${paso.fraccion}</td>
                <td>${cantidad.toFixed(decimales)} ${alimento.unidad}</td>
                <td>${acumulado.toFixed(decimales)} ${alimento.unidad}</td>
                <td>${indice * 30} min</td>
            </tr>
        `;
    });

    // 5. Calcular la medicación
    let adrenalina = '________________';

    if (!pesoDesconocido && !isNaN(peso) && peso > 0) {
        adrenalina = Math.min(peso * 0.01, 0.5).toFixed(2) + ' mg';
    }

    let cetirizina;

    if (edad < 5) {
        cetirizina = '2,5 mg';
    } else if (edad <= 9) {
        cetirizina = '5 mg';
    } else {
        cetirizina = '10 mg';
    }

    // 6. Formatear la fecha
    const fechaFormateada = fecha
        ? new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES')
        : '________________';

    // 7. Evitar que el nombre introduzca código HTML
    const nombreSeguro = document.createElement('span');
    nombreSeguro.textContent = nombre || '________________';

    // 8. Construir el informe
    const informe = document.getElementById('informePDF');

// Aplicar los colores corporativos al informe
informe.style.setProperty(
    '--color-principal',
    hospital.colorPrincipal
);

informe.style.setProperty(
    '--color-secundario',
    hospital.colorSecundario
);

informe.innerHTML = `

<table class="hospital-header-table" style="border-bottom: 3px solid ${hospital.colorPrincipal};">
    <tr>
        <td class="hospital-logo-cell">
            <img
    src="${hospital.logo}"
    alt="Logotipo ${hospital.nombre}"
    class="hospital-logo"
    style="
        width: 120px;
        height: 60px;
        max-width: 120px;
        max-height: 60px;
        object-fit: contain;
    "
>

</td>

        <td class="hospital-info-cell">
            <h1 style="color: ${hospital.colorPrincipal};">
                ${hospital.nombre}
            </h1>
            <p>SERVICIO DE PEDIATRÍA - ALERGOLOGÍA PEDIÁTRICA</p>
        </td>
    </tr>
</table>


    <h2 class="report-title">
        INFORME DE PRUEBA DE PROVOCACIÓN ORAL
    </h2>
      
<h2>1. Datos del paciente</h2>

<table class="patient-table">
    <tr>
        <td><strong>Nombre:</strong> ${nombreSeguro.innerHTML}</td>
        <td><strong>Fecha:</strong> ${fechaFormateada}</td>
    </tr>
    <tr>
        <td><strong>Edad:</strong> ${edad} años</td>
        <td><strong>Peso:</strong> ${
            pesoDesconocido || isNaN(peso) || peso <= 0
                ? 'No disponible'
                : peso + ' kg'
        }</td>
    </tr>
</table>


        <h2>2. Alimento y dosis total</h2>

<p class="food-name">
    <strong>Alimento:</strong> <span>${alimento.nombre}</span>
</p>

<p><strong>Dosis total:</strong> ${dosisTotal} ${alimento.unidad}</p>
<p><strong>Protocolo:</strong> ${numeroTomas} tomas</p>

        <h2>3. Protocolo de administración</h2>

        <table>
            <thead>
                <tr>
                    <th>Toma</th>
                    <th>Fracción</th>
                    <th>Dosis</th>
                    <th>Acumulada</th>
                    <th>Tiempo</th>
                </tr>
            </thead>
            <tbody>
                ${filas}
            </tbody>
        </table>

        <h2>4. Medicación de rescate</h2>

        <p><strong>Adrenalina IM:</strong> ${adrenalina}</p>
        <p><strong>Cetirizina:</strong> ${cetirizina}</p>

        <h2>5. Observaciones</h2>

        <div class="observaciones"></div>

        <p style="margin-top:30px;">
            Firma: ______________________________________
        </p>
    `;

// 9. Esperar a que se carguen las imágenes

const imagenes = informe.querySelectorAll('img');

await Promise.all(
    Array.from(imagenes).map(function(imagen) {

        if (imagen.complete) {
            return Promise.resolve();
        }

        return new Promise(function(resolve) {
            imagen.onload = resolve;
            imagen.onerror = resolve;
        });

    })
);

// 10. Abrir la ventana de impresión
window.print();
}


// 10. Conectar el botón con la función

document.getElementById('generarPDF').addEventListener(
    'click',
    generarInformePDF
);
