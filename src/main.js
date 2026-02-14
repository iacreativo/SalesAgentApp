import { IdentityForm, initIdentityLogic } from './components/IdentityModule.js';

const app = document.getElementById('app');

const initApp = () => {
    // Show Identity Form by default for now
    app.innerHTML = IdentityForm();
    initIdentityLogic();

    console.log("Application Neural Interface Online.");
};

// Remove loader and start
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.querySelector('.initial-loader');
        if (loader) loader.style.display = 'none';
        initApp();
    }, 1000);
});
