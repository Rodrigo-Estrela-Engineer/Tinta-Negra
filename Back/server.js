const express = require("express");
const cors = require("cors");
const { Resend } = require("resend");

require("dotenv").config();

const app = express();

// RESEND
const resend = new Resend(process.env.RESEND);

app.use(cors({
    origin: "https://tinta-negra.vercel.app"
}));

app.use(express.json());

app.post("/cadastro", async (req, res) => {

    const { nome, email } = req.body;

    console.log(req.body);

    try {

        console.log("Enviando email para " + email);

        await resend.emails.send({

            from:  "naoresponda@tintanegra.work.gd",

            to: email,

            reply_to: "Tintanegrasenac@gmail.com",
            
            subject: "Acesso aos dados - Tinta Negra",

            html: `
            
                <h1>Olá, ${nome}</h1>

                <p>
                    Seu cadastro foi realizado com sucesso.
                </p>

                <p>
                    Clique no botão abaixo para acessar os dados
                    coletados pelo sistema da Tinta Negra:
                </p>

                <a 
                    href="${process.env.LINK}"
                    style="
                        display:inline-block;
                        padding:15px 25px;
                        background:#f5b942;
                        color:black;
                        text-decoration:none;
                        border-radius:8px;
                        font-weight:bold;
                    "
                >
                    Acessar Dados
                </a>

                <p style="margin-top:20px;">
                    Projeto acadêmico - Tinta Negra
                </p>

            `
        });

        console.log("Email enviado com sucesso!");

        res.json({
            sucesso: true,
            mensagem: "O link foi enviado para seu email!"
        });

    } catch (erro) {

        console.log(erro);

        res.status(500).json({
            sucesso: false,
            mensagem: "Erro ao enviar email"
        });
    }

});

// rota teste
app.get("/", (req, res) => {
    res.send("API ONLINE");
});

// PORTA DO RENDER
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});