// Variable global para guardar los datos originales
let todosLosPokemons = []; 

const inputBusqueda = document.getElementById('txtBuscar');
const statusMsg = document.getElementById('status-info');

// (a) Detectar cambios con addEventListener("input")
inputBusqueda.addEventListener('input', (e) => {
    const valor = e.target.value.toLowerCase();

    // (a) No buscar si hay menos de 3 caracteres
    if (valor.length < 3) {
        statusMsg.innerText = "Ingresa al menos 3 caracteres...";
        return;
    }

    // (b) Mostrar "Buscando..."
    statusMsg.innerText = "Buscando...";

    // (e) Filtrar localmente con .filter()
    const filtrados = todosLosPokemons.filter(p => 
        p.name.toLowerCase().includes(valor)
    );

    // (d) Manejar resultados vacíos
    if (filtrados.length === 0) {
        statusMsg.innerText = "No se encontraron resultados para: " + valor;
        contenedor.innerHTML = ""; 
    } else {
        statusMsg.innerText = `Se encontraron ${filtrados.length} resultados`;
        renderizarCards(filtrados); // (c) Actualizar tarjetas
    }
});