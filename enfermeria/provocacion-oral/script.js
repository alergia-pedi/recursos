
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
