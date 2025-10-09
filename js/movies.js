
// Declaramos la variable global
const movieList = document.getElementById("lista-peliculas");



// funcion para recorrer la lista de musica y pintarlos en el dom
function crearListaMovies(data) {
    movieList.innerHTML ="";
    data.forEach(pelicula => {
        console.log("titulo: " + pelicula.titulo + "\n" + " genero: " + pelicula.genero + "\n" + "duracion: " + pelicula.duracion + "anio: " + pelicula.anio);

        // movieList.innerHTML ="";

        const info = document.createElement("li");
        const detalle = document.createElement("ul");

        const titulo = document.createElement("li");
        titulo.innerHTML = 'Titulo: ' + pelicula.titulo;

        const genero = document.createElement("li");
        genero.innerHTML = 'Genero: ' + pelicula.genero;

        const duracion = document.createElement("li");
        duracion.innerHTML = 'Duracion: ' + pelicula.duracion;

        const anio = document.createElement("li");
        anio.innerHTML = 'Año: ' + pelicula.anio;

        detalle.appendChild(titulo);
        detalle.appendChild(genero);
        detalle.appendChild(duracion);
        detalle.appendChild(anio);
        info.appendChild(detalle);
        movieList.appendChild(info);
    });
}



// Function para consultar al json
function cargarJsonMovies() {
    fetch("movies.json")

        .then(response => response.json())

        .then(data => {
            console.log("Llegaron los datos con exito");
            crearListaMovies(data);
        })

        .catch(error => {
            console.error("Error al cargar el JSON:", error);

        });
}



// funcion para llamar el json mediante el click del boton
const btnCargarPeli = document.getElementById("btn-peliculas");

btnCargarPeli.addEventListener("click", () => {
    cargarJsonMovies();
});