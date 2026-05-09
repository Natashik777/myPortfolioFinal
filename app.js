
document.addEventListener('DOMContentLoaded', () => {
    
    
    const btnHamburger = document.querySelector('.hamburger'); 
    const menuPanel = document.querySelector('.menu-panel');
    const menuLinks = document.querySelectorAll('.menu-panel a');

    
    if (btnHamburger && menuPanel) {
        
        
        btnHamburger.addEventListener('click', (event) => {
            
            event.stopPropagation(); 
            menuPanel.classList.toggle('active');
            btnHamburger.classList.toggle('open'); 
        });

        
        menuLinks.forEach((link) => {
            link.addEventListener('click', () => {
                menuPanel.classList.remove('active');
                btnHamburger.classList.remove('open');
            });
        });

        
        document.addEventListener('click', (event) => {
            const isClickInsideMenu = menuPanel.contains(event.target);
            const isClickOnHamburger = btnHamburger.contains(event.target);

            if (!isClickInsideMenu && !isClickOnHamburger) {
                menuPanel.classList.remove('active');
                btnHamburger.classList.remove('open');
            }
        });
        
    } else {
        console.error("Error");
    }
});