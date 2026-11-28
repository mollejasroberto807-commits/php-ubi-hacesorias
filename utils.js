// Este archivo ya no es necesario, todas las funciones están en config.js
// Puedes eliminarlo o dejarlo como referencia

// Para compatibilidad con código existente, importamos todo desde config.js
// En las páginas HTML, asegúrate de cargar config.js antes que utils.js
try {
    if (typeof BOTS_CONFIG !== 'undefined') {
        // Todo está bien, config.js está cargado
    } else {
        console.error('Error: config.js no está cargado. Asegúrate de cargar config.js antes que utils.js');
    }
} catch (e) {
    console.error('Error al verificar config.js:', e);
}