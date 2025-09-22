// === Mensaje de bienvenida en la consola ===
console.log("Bienvenido a 'Recetas La Buena Onda' 🍽");

// === Interactividad con recetas ===
document.addEventListener("DOMContentLoaded", () => {
    // Seleccionamos todos los títulos de recetas
    const recetas = document.querySelectorAll(".featured-info h2");

    recetas.forEach((receta) => {
        receta.addEventListener("click", () => {
            alert("Has seleccionado la receta: " + receta.textContent);
            });
        });
});