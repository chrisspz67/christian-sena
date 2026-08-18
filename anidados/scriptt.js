// Array de objetos para representar los jugos
const jugos = [
  { nombre: "Naranja", precio: 2.5, descripcion: "Jugoso y refrescante" },
  { nombre: "Manzana", precio: 2, descripcion: "Dulce y nutritivo" },
  { nombre: "Piña", precio: 3, descripcion: "Exótico y tropical" }
];

// Obtener el elemento de la lista
const listaJugos = document.getElementById('lista-jugos');

// Función para crear un elemento de lista para cada jugo
function crearElementoJugo(jugo) {
  const li = document.createElement('li');
  li.textContent = `${jugo.nombre} - $${jugo.precio}`;

  // Agregar un evento de clic para mostrar detalles
  li.addEventListener('click', () => {
      alert(`Descripción: ${jugo.descripcion}`);
  });

  return li;
}

// Agregar los jugos a la lista
jugos.forEach(jugo => {
  listaJugos.appendChild(crearElementoJugo(jugo));
});