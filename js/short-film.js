
// Declaramos la variable global
const shortList = document.getElementById("lista-cortometrajes");



// funcion para recorrer la lista de cortometrajes y pintarlos en el dom
function crearListashort(data) {
    shortList.innerHTML ="";
    data.forEach(cortometraje => {
        console.log("titulo: " + cortometraje.titulo + "\n" + " genero: " + cortometraje.genero + "\n" + "duracion: " + cortometraje.duracion + "anio: " + cortometraje.anio);

        const info = document.createElement("li");
        const detalle = document.createElement("ul");

        const titulo = document.createElement("li");
        titulo.innerHTML = 'Titulo: ' + cortometraje.titulo;

        const genero = document.createElement("li");
        genero.innerHTML = 'Genero: ' + cortometraje.genero;

        const duracion = document.createElement("li");
        duracion.innerHTML = 'Duracion: ' + cortometraje.duracion;

        const anio = document.createElement("li");
        anio.innerHTML = 'Año: ' + cortometraje.anio;

        detalle.appendChild(titulo);
        detalle.appendChild(genero);
        detalle.appendChild(duracion);
        detalle.appendChild(anio);
        info.appendChild(detalle);
        shortList.appendChild(info);
    });
}



// Function para consultar al json
function cargarJsonShort() {
    fetch("short-film.json")

        .then(response => response.json())

        .then(data => {
            console.log("Llegaron los datos con exito");
            crearListashort(data);
        })

        .catch(error => {
            console.error("Error al cargar el JSON:", error);

        });
}



// funcion para llamar el json mediante el click del boton
const btnCargarCorto = document.getElementById("btn-cortometraje");

btnCargarCorto.addEventListener("click", () => {
    cargarJsonShort();
});