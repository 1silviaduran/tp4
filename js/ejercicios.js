// (a) Calcular promedio usando reduce()
const calcularPromedio = (notas) => {
    const suma = notas.reduce((acumulador, nota) => acumulador + nota, 0);
    return suma / notas.length;
};

// (b) Filtrar aprobados usando filter()
const filtrarAprobados = (alumnos) => {
    return alumnos.filter(alumno => alumno.nota >= 6);
};

// (c) Formatear alumnos usando map()
const formatearAlumnos = (alumnos) => {
    return alumnos.map(alumno => `Nombre: ${alumno.nombre} - Nota: ${alumno.nota}`);
};

// (d) Buscar alumno por nombre usando find()
const buscarAlumno = (alumnos, nombre) => {
    return alumnos.find(alumno => alumno.nombre.toLowerCase() === nombre.toLowerCase());
};

// --- PRUEBAS EN CONSOLA ---
const listaAlumnos = [
    { nombre: "Ana", nota: 8 },
    { nombre: "Pedro", nota: 4 },
    { nombre: "Lucía", nota: 9 },
    { nombre: "Marcos", nota: 5 }
];

console.log("Promedio de notas:", calcularPromedio([8, 4, 9, 5]));
console.log("Alumnos aprobados:", filtrarAprobados(listaAlumnos));
console.log("Lista formateada:", formatearAlumnos(listaAlumnos));
console.log("Búsqueda de 'Lucía':", buscarAlumno(listaAlumnos, "Lucía"));