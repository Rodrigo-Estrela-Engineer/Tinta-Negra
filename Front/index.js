
  const form = document.querySelector("form");

  form.addEventListener("submit", function(event){
    event.preventDefault();

    const mensagem = document.createElement("div");

    mensagem.innerHTML = `
      <p style="
        margin-top:20px;
        background:#1f7a1f;
        color:white;
        padding:15px;
        border-radius:8px;
        font-weight:bold;
      ">
        ✅ Cadastro realizado com sucesso! 
        O código de acesso será enviado para o seu e-mail.
      </p>
    `;

    
    const antigaMensagem = document.querySelector(".mensagem-sucesso");
    if(antigaMensagem){
      antigaMensagem.remove();
    }

    mensagem.classList.add("mensagem-sucesso");

    form.appendChild(mensagem);

    
    form.reset();
  });
