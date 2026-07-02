//==================================================
// CONTATO - ANDREIA PESSOA CONFEITARIA
//==================================================

const formulario = document.getElementById("contactForm");

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");
const assunto = document.getElementById("assunto");
const mensagem = document.getElementById("mensagem");

//==================================================
// REMOVER ERROS
//==================================================

function limparErros() {

    document.querySelectorAll(".is-invalid").forEach(campo => {

        campo.classList.remove("is-invalid");

    });

}

//==================================================
// VALIDAR EMAIL
//==================================================

function validarEmail(emailDigitado) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailDigitado);

}

//==================================================
// VALIDAR TELEFONE
//==================================================

function validarTelefone(numero) {

    const telefoneLimpo = numero.replace(/\D/g, "");

    return telefoneLimpo.length >= 10;

}

//==================================================
// ENVIAR FORMULÁRIO
//==================================================

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    limparErros();

    let valido = true;

    //==============================
    // Nome
    //==============================

    if (nome.value.trim().length < 3) {

        nome.classList.add("is-invalid");

        valido = false;

    }

    //==============================
    // Email
    //==============================

    if (!validarEmail(email.value.trim())) {

        email.classList.add("is-invalid");

        valido = false;

    }

    //==============================
    // Telefone
    //==============================

    if (!validarTelefone(telefone.value)) {

        telefone.classList.add("is-invalid");

        valido = false;

    }

    //==============================
    // Assunto
    //==============================

    if (assunto.value.trim() === "") {

        assunto.classList.add("is-invalid");

        valido = false;

    }

    //==============================
    // Mensagem
    //==============================

    if (mensagem.value.trim().length < 10) {

        mensagem.classList.add("is-invalid");

        valido = false;

    }

    if (!valido) {

        return;

    }

    //==================================================
    // MENSAGEM DE SUCESSO
    //==================================================

    const alerta = document.createElement("div");

    alerta.className = "alert alert-success mt-4";

    alerta.innerHTML = `

        <i class="bi bi-check-circle-fill me-2"></i>

        <strong>Mensagem enviada com sucesso!</strong><br>

        Em breve entraremos em contato com você.

    `;

    formulario.after(alerta);

    formulario.reset();

    setTimeout(() => {

        alerta.remove();

    }, 5000);

});