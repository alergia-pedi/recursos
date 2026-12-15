// Variable donde guardaremos el catálogo
let catalogo = [];

// Función para cargar los alimentos
async function cargarCatalogo() {

    try {

        // Leer el archivo JSON
        const respuesta = await fetch('./catalogo.json');

        // Comprobar que se ha cargado correctamente
        if (!respuesta.ok) {
            throw new Error('No se pudo cargar el catálogo');
        }

        // Convertir el JSON en datos que JavaScript pueda utilizar
        const datos = await respuesta.json();

        // Guardar la lista de alimentos
        catalogo = datos.alimentos;

        // Mostrar en consola cuántos alimentos hemos cargado
        console.log('Catálogo cargado:', catalogo.length, 'alimentos');

    } catch (error) {

        console.error('Error al cargar el catálogo:', error);

    }
}

// Ejecutar la función cuando se cargue la página
document.addEventListener('DOMContentLoaded', cargarCatalogo);
