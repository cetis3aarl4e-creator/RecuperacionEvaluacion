const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const lista = document.getElementById("lista");
const final = document.getElementById("final");

let alumnos = JSON.parse(localStorage.getItem("recuperacion")) || [];

mostrarAlumnos();

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const matematicas = leer("m");
    const espanol = leer("e");
    const historia = leer("h");

    const todas = matematicas.concat(espanol).concat(historia);

    const p = promedio(todas);

    let estado = "reprobado";

    if (p >= 70) {
        estado = "aprobado";
    }

    const alumno = {
        nombre: nombre.value.toLowerCase(),
        matematicas: matematicas,
        espanol: espanol,
        historia: historia,
        promedio: p,
        estado: estado
    };

    alumnos.push(alumno);

    localStorage.setItem("recuperacion", JSON.stringify(alumnos));

    mostrarAlumnos();

    formulario.reset();
    nombre.focus();

});

function leer(prefijo) {

    const notas = [];

    for (let i = 1; i <= 5; i++) {
        notas.push(Number(document.getElementById(prefijo + i).value));
    }

    return notas;
}

function promedio(notas) {

    let suma = 0;

    for (let i = 0; i < notas.length; i++) {
        suma = suma + notas[i];
    }

    return suma / notas.length;
}

function mostrarAlumnos() {

    lista.innerHTML = "";

    let tabla = `
        <table>
            <tr>
                <th>alumno</th>
                <th>matematicas</th>
                <th>espanol</th>
                <th>historia</th>
                <th>promedio</th>
                <th>estado</th>
            </tr>
    `;

    for (let i = 0; i < alumnos.length; i++) {

        const alumno = alumnos[i];

        tabla = tabla + `
            <tr>
                <td>${alumno.nombre}</td>
                <td>${alumno.matematicas.join(", ")}</td>
                <td>${alumno.espanol.join(", ")}</td>
                <td>${alumno.historia.join(", ")}</td>
                <td>${alumno.promedio.toFixed(1)}</td>
                <td>${alumno.estado}</td>
            </tr>
        `;
    }

    tabla = tabla + "</table>";

    lista.innerHTML = tabla;

    mostrarFinal();
}

function mostrarFinal() {

    if (alumnos.length === 0) {
        final.textContent = "";
        return;
    }

    let suma = 0;

    for (let i = 0; i < alumnos.length; i++) {
        suma = suma + alumnos[i].promedio;
    }

    final.textContent = "promedio general: " + (suma / alumnos.length).toFixed(1);
}
