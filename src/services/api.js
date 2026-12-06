// api.js
// todo lo que habla con DBMEALdb vive aquí
const API = "https://www.themealdb.com/api/json/v1/1";
const CATEGORIAS ={
    Beff: "Res",
    Breackfast: "Desayuno",
    Chiken: "Pollo",
    Dessert: "Postre",
    Goat: "Cabra",
    Lamb: "Cordero",
    Miscellaneous: "Variada",
    
}

export async function obtenerRecetas() {
    const respuesta = await fetch(`${API}/search.php?s=`);
    const datos = await respuesta.json();
    return datos.meals;
}