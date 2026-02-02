function loadContent(pageName) {
    const contentPath = `content-${pageName}.html`; // O 'content/content-' + pageName + '.html'
    const contentPlaceholder = document.getElementById('main-content-placeholder');

    console.log("Intentando cargar:", contentPath); // Para saber qué ruta está buscando

    fetch(contentPath)
    .then(response => {
        if(!response.ok) {
            throw new Error(`No se encontró el archivo: ${contentPath} (Error ${response.status})`);
        }
        return response.text();
    })
    .then(data => {
        contentPlaceholder.innerHTML = data;
        
        window.location.hash = pageName;
    })
    .catch(err => {
        console.error("Hubo un problema:", err.message);
        contentPlaceholder.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
    });
}

function checkUrl() {
    // Si la URL es index.html#proyectos, el hash será "proyectos"
    const hash = window.location.hash.substring(1); 
    
    if (hash) {
        loadContent(hash);
    } else {
        // Solo si no hay nada en la URL, vamos a la principal
        loadContent('about'); 
    }
}

window.addEventListener('hashchange', checkUrl);

function setupSpaNavigation() {
    const menuButtons = document.querySelectorAll('.button-menu');
    
    menuButtons.forEach(button => {
        button.onclick = function() {
            const page = this.getAttribute('data-page');
            console.log("Cargando sección:", page);
            loadContent(page);
        };
    });

    // Cargar la primera sección por defecto
    checkUrl();
    
}