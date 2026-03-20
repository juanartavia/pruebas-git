let clics = 0;

const mensajes = [
    '¡Git es genial para controlar nuevas funcionalidades!',
    '¡Recuerda hacer commit de tus cambios!',
    '¡Las ramas te permiten trabajar en paralelo!',
    '¡git push y comparte tu trabajo con el mundo!',
    '¡Usa git log para ver el historial de commits!',
];

document.getElementById('btn-accion').addEventListener('click', function () {
    clics++;
    document.getElementById('contador').textContent = clics;

    const mensajeEl = document.getElementById('mensaje');
    mensajeEl.textContent = mensajes[clics % mensajes.length];
    mensajeEl.style.opacity = '0';
    setTimeout(() => { mensajeEl.style.opacity = '1'; }, 50);
});
