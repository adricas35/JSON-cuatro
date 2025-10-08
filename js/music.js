
// Declaramos la variable global
const playList = document.getElementById("lista-musica");



// funcion para recorrer la lista de musica y pintarlos en el dom
function crearLista(data) {
    data.forEach(cancion => {
        console.log("titulo: " + cancion.titulo + "\n" + " genero: " + cancion.genero + "\n" + "duracion: " + cancion.cancion + "artista: " + cancion.artista);
        const info = document.createElement("li");
        const detalle = document.createElement("ul");

        const titulo = document.createElement("li");
        titulo.innerHTML = 'Titulo: ' + cancion.titulo;

        const genero = document.createElement("li");
        genero.innerHTML = 'Genero: ' + cancion.genero;

        const duracion = document.createElement("li");
        duracion.innerHTML = 'Duracion: ' + cancion.duracion;

        const artista = document.createElement("li");
        artista.innerHTML = 'Artista: ' + cancion.artista;

        detalle.appendChild(titulo);
        detalle.appendChild(genero);
        detalle.appendChild(duracion);
        detalle.appendChild(artista);
        info.appendChild(detalle);
        playList.appendChild(info);
    });
}



// Function para consultar al json
function cargarJson() {
    fetch("music.json")

        .then(response => response.json())

        .then(data => {
            console.log("Llegaron los datos con exito");
            crearLista(data);
        })

        .catch(error => {
            console.error("Error al cargar el JSON:", error);

        });
}



// funcion para llamar el json mediante el click del boton
const btnCargar = document.getElementById("btn-musica");

btnCargar.addEventListener("click", () => {
    cargarJson();
});