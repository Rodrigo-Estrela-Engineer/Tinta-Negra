const express = require("express");
const cors = require("cors");
const emailjs = require("@emailjs/nodejs");

require("dotenv").config();

const app = express();

// CORS
app.use(cors({
    origin: [
        "https://tinta-negra.vercel.app",
        "https://tintanegra.work.gd"
    ]
}));

// JSON
app.use(express.json());

// ROTA CADASTRO
app.post("/cadastro", async (req, res) => {

    const { nome, email } = req.body;

    console.log("Dados recebidos:");
    console.log(req.body);

    try {

        console.log("Enviando email para:", email);

        // ENVIO EMAILJS
        const response = await emailjs.send(

            process.env.SERVICE_ID,

            process.env.TEMPLATE_ID,

            {
                nome: nome,
                email: email,
                link: process.env.LINK
            },

            {
                publicKey: process.env.PUBLIC_KEY,

                privateKey: process.env.PRIVATE_KEY
            }
        );

        console.log("Resposta EmailJS:");
        console.log(response);

        console.log("Email enviado com sucesso!");

        // RESPOSTA SUCESSO
        res.status(200).json({
            sucesso: true,
            mensagem: "O link foi enviado para seu email!"
        });

    } catch (erro) {

        console.log("Erro ao enviar email:");
        console.log(erro);

        // RESPOSTA ERRO
        res.status(500).json({
            sucesso: false,
            mensagem: "Erro ao enviar email"
        });
    }

});

// TESTE API
app.get("/", (req, res) => {

    res.send("API ONLINE");

});

// PORTA
const PORT = process.env.PORT || 3000;

// SERVIDOR
app.listen(PORT, () => {

    console.log(`Servidor rodando na porta ${PORT}`);

});