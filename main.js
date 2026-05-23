   // =========================
        // REFERENCIAS DEL DOM
        // =========================

        const input = document.getElementById("notaInput");
        const boton = document.getElementById("btnAgregar");
        const lista = document.getElementById("listaNotas");

        // Confirmar referencias
        console.log("Input encontrado:", input);
        console.log("Botón encontrado:", boton);
        console.log("Lista encontrada:", lista);

        // =========================
        // LOCAL STORAGE
        // =========================

        let notas = JSON.parse(localStorage.getItem("notas")) || [];

        console.log("Notas cargadas:", notas.length);

        // =========================
        // EVENTO BOTÓN
        // =========================

        boton.addEventListener("click", agregarNota);

        // =========================
        // AGREGAR NOTA
        // =========================

        function agregarNota() {

            let texto = input.value.trim();

            if (texto === "") {
                alert("Escribe una nota");
                return;
            }

            // Agregar al arreglo
            notas.push(texto);

            console.log("Nota agregada:", texto);

            // Guardar en Local Storage
            localStorage.setItem(
                "notas",
                JSON.stringify(notas)
            );

            console.log("Arreglo actualizado:", notas);

            // Actualizar DOM
            mostrarNotas();

            // Limpiar input
            input.value = "";
        }

        // =========================
        // ELIMINAR NOTA
        // =========================

        function eliminarNota(index) {

            console.log("Nota eliminada:", notas[index]);

            // Eliminar del arreglo
            notas.splice(index, 1);

            // Actualizar Local Storage
            localStorage.setItem(
                "notas",
                JSON.stringify(notas)
            );

            console.log("Arreglo actualizado:", notas);

            // Actualizar DOM
            mostrarNotas();
        }

        // =========================
        // MOSTRAR NOTAS
        // =========================

        function mostrarNotas() {

            lista.innerHTML = "";

            notas.forEach((nota, index) => {

                let li = document.createElement("li");

                li.innerHTML = `
                    ${nota}
                    <button class="delete"
                        onclick="eliminarNota(${index})">
                        X
                    </button>
                `;

                lista.appendChild(li);
            });
        }

        // Mostrar al iniciar
        mostrarNotas();