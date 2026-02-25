document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.view-section');
    const currentViewTitle = document.getElementById('current-view-title');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const viewId = item.getAttribute('data-view');
            
            // Actualizar menú activo
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Cambiar sección visible
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === viewId) {
                    section.classList.add('active');
                }
            });

            // Cambiar título del header
            currentViewTitle.textContent = item.textContent.trim();
        });
    });
});