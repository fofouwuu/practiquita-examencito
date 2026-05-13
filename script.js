const contenedor = document.getElementById("contenedor-servicios");
const buscador = document.getElementById("buscador");

let servicios = [];

fetch("servicios.json")
  .then(response => response.json())
  .then(data => {

    servicios = data;

    mostrarServicios(servicios);

  })
  .catch(error => {

    console.log("Error al cargar el archivo JSON:", error);

  });

function mostrarServicios(lista) {

  contenedor.innerHTML = "";

  if(lista.length === 0){

    contenedor.innerHTML = `
      <p class="sin-resultados">
        No se encontraron servicios.
      </p>
    `;

    return;
  }

  lista.forEach(servicio => {

    const tarjeta = document.createElement("div");

    tarjeta.classList.add("tarjeta");

    tarjeta.innerHTML = `

      <img src="${servicio.imagen}" alt="${servicio.nombre}">

      <div class="contenido">

        <h2>${servicio.nombre}</h2>

        <span class="categoria">
          ${servicio.categoria}
        </span>

        <p class="descripcion">
          ${servicio.descripcion}
        </p>

        <p class="responsable">
          Responsable: ${servicio.responsable}
        </p>

        <button class="btn-detalle">
          Ver detalle
        </button>

      </div>
    `;

    const boton = tarjeta.querySelector(".btn-detalle");

    boton.addEventListener("click", () => {

      alert(
        "Servicio: " + servicio.nombre +
        "\n\nCategoría: " + servicio.categoria +
        "\n\nDescripción: " + servicio.descripcion +
        "\n\nResponsable: " + servicio.responsable
      );

    });

    contenedor.appendChild(tarjeta);

  });

}

buscador.addEventListener("input", () => {

  const texto = buscador.value.toLowerCase();

  const filtrados = servicios.filter(servicio =>

    servicio.nombre.toLowerCase().includes(texto) ||

    servicio.categoria.toLowerCase().includes(texto)

  );

  mostrarServicios(filtrados);

});