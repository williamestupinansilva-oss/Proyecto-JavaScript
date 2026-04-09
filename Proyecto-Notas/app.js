
const aprendices = [
  { nombre: "William Estupiñan", nota: 4.8, programa: "ADSO" },
  { nombre: "Sebastian Suns", nota: 2.8, programa: "ADSO" },
  { nombre: "Mariana Monroy", nota: 3.7, programa: "Diseño Web" },
  { nombre: "Sara Cruz", nota: 1.9, programa: "ADSO" },
  { nombre: "", nota: 5.0, programa: "Diseño Web" }
];


function mostrarAprendices() {
  console.log("\n Lista de aprendices:");
  aprendices.forEach(a => {
    console.log(`${a.nombre} - Nota: ${a.nota} - Programa: ${a.programa}`);
  });
}


function verAprobados() {
  const aprobados = aprendices.filter(a => a.nota >= 3.0);
  console.log("\n Aprobados:");
  aprobados.forEach(a => console.log(a.nombre, a.nota));
}


function verReprobados() {
  const reprobados = aprendices.filter(a => a.nota < 3.0);
  console.log("\n Reprobados:");
  reprobados.forEach(a => console.log(a.nombre, a.nota));
}


function nombresMayusculas() {
  const nombres = aprendices.map(a => a.nombre.toUpperCase());
  console.log("\n Nombres en mayúsculas:");
  console.log(nombres);
}


function calcularPromedio() {
  const suma = aprendices.reduce((acc, a) => acc + a.nota, 0);
  const promedio = suma / aprendices.length;
  console.log("\n Promedio general:", promedio.toFixed(2));
}


function ordenarPorNota() {
  const ordenados = [...aprendices].sort((a, b) => b.nota - a.nota);
  console.log("\n Ordenados de mayor a menor:");
  ordenados.forEach(a => console.log(a.nombre, a.nota));
}


function clasificarNota(nota) {
  let categoria;

  switch (Math.floor(nota)) {
    case 1:
    case 2:
      categoria = "Bajo";
      break;
    case 3:
      categoria = "Básico";
      break;
    case 4:
      categoria = "Alto";
      break;
    case 5:
      categoria = "Superior";
      break;
    default:
      categoria = "Nota inválida";
  }

  console.log(` Clasificación: ${categoria}`);
}


function buscarAprendiz(nombre) {
  const encontrado = aprendices.find(a => a.nombre.toLowerCase() === nombre.toLowerCase());
  if (encontrado) {
    console.log(" Encontrado:", encontrado);
  } else {
    console.log(" No encontrado");
  }
}


function validarEstados() {
  const hayReprobados = aprendices.some(a => a.nota < 3);
  const todosAprueban = aprendices.every(a => a.nota >= 3);

  console.log("\n ¿Hay reprobados?:", hayReprobados);
  console.log(" ¿Todos aprobaron?:", todosAprueban);
}


let opcion;

while (opcion !== 0) {
  opcion = Number(prompt(`
===== MENÚ =====
1. Ver aprendices
2. Ver aprobados
3. Ver reprobados
4. Nombres en mayúsculas
5. Promedio
6. Ordenar por nota
7. Clasificar nota
8. Buscar aprendiz
9. Validar estados
0. Salir
Elige una opción:
`));

  switch (opcion) {
    case 1:
      mostrarAprendices();
      break;
    case 2:
      verAprobados();
      break;
    case 3:
      verReprobados();
      break;
    case 4:
      nombresMayusculas();
      break;
    case 5:
      calcularPromedio();
      break;
    case 6:
      ordenarPorNota();
      break;
    case 7:
      let nota = Number(prompt("Ingrese la nota:"));
      clasificarNota(nota);
      break;
    case 8:
      let nombre = prompt("Ingrese el nombre:");
      buscarAprendiz(nombre);
      break;
    case 9:
      validarEstados();
      break;
    case 0:
      console.log("Saliendo del sistema...");
      break;
    default:
      console.log("Opción inválida");
  }
}