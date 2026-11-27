
// CONTADOR DE HIDRATACIÓN

let vasos = 0;
const meta = 8;

function actualizarContador() {

    document.getElementById("vasos").textContent =
        vasos + " / " + meta;

    const mensaje = document.getElementById("mensaje-agua");

    if (vasos === 0) {
        mensaje.textContent = "¡Empieza registrando tu primer vaso!";
    } else if (vasos < meta) {
        mensaje.textContent =
            "¡Buen trabajo! Sigue registrando tu progreso.";
    } else {
        mensaje.textContent =
            "¡Has alcanzado la meta demostrativa!";
    }
}

function agregarVaso() {

    if (vasos < meta) {
        vasos++;
        actualizarContador();
    } else {
        document.getElementById("mensaje-agua").textContent =
            "¡Ya completaste la meta de demostración!";
    }

}

function reiniciarVasos() {
    vasos = 0;
    actualizarContador();
}


// ANIMACIÓN AL DESPLAZARSE

const elementos = document.querySelectorAll(
    ".card, .beneficio, .problema-grid, .herramientas-grid, .demo-contenido"
);

elementos.forEach(elemento => {
    elemento.classList.add("revelar");
});

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach(entrada => {

        if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
        }

    });

}, {
    threshold: 0.15
});

elementos.forEach(elemento => {
    observador.observe(elemento);
});


// ESTADÍSTICAS ANIMADAS

const numeros = document.querySelectorAll(".numero");

const observadorNumeros = new IntersectionObserver((entradas) => {

    entradas.forEach(entrada => {

        if (entrada.isIntersecting) {

            const elemento = entrada.target;
            const valorFinal = Number(elemento.dataset.valor);
            let actual = 0;

            const incremento = Math.max(
                1, Math.ceil(valorFinal / 35)
            );

            const intervalo = setInterval(() => {

                actual += incremento;

                if (actual >= valorFinal) {
                    actual = valorFinal;
                    clearInterval(intervalo);
                }

                elemento.textContent =
                    actual + (valorFinal === 100 ? "%" : "");

            }, 35);

            observadorNumeros.unobserve(elemento);
        }

    });

}, {
    threshold: 0.5
});

numeros.forEach(numero => {
    observadorNumeros.observe(numero);
});
