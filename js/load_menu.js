function loadMenu() {
    const divBarralateral = document.getElementById('div-barralateral');

    if (divBarralateral) {
        fetch('menu.html')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Error al cargar el menu: ${response.status}`);
                }
                return response.text();
            })
            .then(data => {
                divBarralateral.innerHTML = data;
                setupSpaNavigation();

                // --- LÓGICA DEL MENÚ HAMBURGUESA ---
                const btn = document.getElementById('hamburger-btn');
                const menu = document.querySelector('.barra-lateral');

                if (btn && menu) {
                    btn.onclick = function () {
                        menu.classList.toggle('active'); // Si tiene la clase la quita, si no, la pone.
                    };

                    // Opcional: Cerrar el menú automáticamente al hacer clic en un botón de sección
                    const menuButtons = document.querySelectorAll('.button-menu');
                    menuButtons.forEach(b => {
                        b.addEventListener('click', () => menu.classList.remove('active'));
                    });
                }
            })
    }
}

loadMenu();