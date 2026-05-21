const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config()

const app = express();

app.use(cors({
    origin: "https://tinta-negra.vercel.app"
}));
app.use(express.json());

app.post("/cadastro", async (req, res) => {

    const { nome, email } = req.body;
    console.log(req.body)

    // configuração do email
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    try {
    console.log("Enviando email para " + req.body.email)
        await transporter.sendMail({

    from: process.env.EMAIL_USER,

    to: email,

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
    res.json({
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

app.listen(3000, () => {
    console.log("Servidor rodando");
});