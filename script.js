const searchInput = document.getElementById('search-input');
const btnSearch = document.getElementById('btn-search');
const btnLucky = document.getElementById('btn-lucky');

function ejecutarBusqueda() {
    const query = searchInput.value.trim();

    if (query !== "") {
        const urlSegura = `https://google.com/search?q=${encodeURIComponent(query)}`;
        window.location.href = urlSegura;
    }
}

btnSearch.addEventListener('click', (event) => {
    event.preventDefault();
    ejecutarBusqueda();
});

btnLucky.addEventListener('click', (event) => {
    event.preventDefault();
    ejecutarBusqueda();
});

searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        ejecutarBusqueda();
    }
});