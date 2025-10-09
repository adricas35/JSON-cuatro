
// Declaramos la variable global
const playList = document.getElementById("lista-musica");



// funcion para recorrer la lista de musica y pintarlos en el dom
function crearListaMusic(data) {
    playList.innerHTML ="";
    data.forEach(cancion => {
        console.log("titulo: " + cancion.titulo + "\n" + " genero: " + cancion.genero + "\n" + "duracion: " + cancion.duracion+ "artista: " + cancion.artista);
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
function cargarJsonMusic() {
    fetch("music.json")

        .then(response => response.json())

        .then(data => {
            console.log("Llegaron los datos con exito");
            crearListaMusic(data);
        })

        .catch(error => {
            console.error("Error al cargar el JSON:", error);

        });
}



// funcion para llamar el json mediante el click del boton
const btnCargarMusica = document.getElementById("btn-musica");

btnCargarMusica.addEventListener("click", () => {
    cargarJsonMusic();
});