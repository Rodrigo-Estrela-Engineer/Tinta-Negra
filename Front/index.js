const form = document.querySelector("form");

// controla se já está enviando
let enviando = false;

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    // impede múltiplos cliques
    if (enviando) return;

    enviando = true;

    const nome = form.querySelector('input[type="text"]').value;

    const email = form.querySelector('input[type="email"]').value;

    try {

        const resposta = await fetch("https://tinta-negra.onrender.com/cadastro", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                nome,
                email
            })

        });

        const dados = await resposta.json();

        // esconde formulário
        form.style.display = "none";

        // evita duplicar mensagem
        const mensagemExistente = document.querySelector(".mensagem-sucesso");

        if (mensagemExistente) {
            mensagemExistente.remove();
        }

        // cria mensagem
        const mensagem = document.createElement("div");

        mensagem.classList.add("mensagem-sucesso");

        mensagem.innerHTML = `
            <div style="
                margin-top:20px;
                background:#1f7a1f;
                color:white;
                padding:25px;
                border-radius:10px;
                text-align:center;
            ">

                <h2 style="margin-bottom:10px;">
                    ✅ Email enviado!
                </h2>

                <p>
                    ${dados.mensagem}
                </p>

            </div>
        `;

        form.parentNode.appendChild(mensagem);

    } catch (erro) {

        console.log(erro);

        // libera novo envio em caso de erro
        enviando = false;

        const antigaMensagem = document.querySelector(".mensagem-erro");

        if (antigaMensagem) {
            antigaMensagem.remove();
        }

        const erroMensagem = document.createElement("div");

        erroMensagem.classList.add("mensagem-erro");

        erroMensagem.innerHTML = `
            <p style="
                margin-top:20px;
                background:#a11d1d;
                color:white;
                padding:15px;
                border-radius:8px;
                font-weight:bold;
            ">
                ❌ Erro ao enviar email.
            </p>
        `;

        form.appendChild(erroMensagem);

    }

});
