
// =====================================
// 1. VARIABLES GENERALES
// =====================================

let catalogo = [];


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

