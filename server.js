const express = require("express");
const fs = require("fs");


function lerBanco() {
    const dados = fs.readFileSync("database.json");

    return JSON.parse(dados);
}

function salvarBanco(dados) {
    fs.writeFileSync(
        "database.json",
        JSON.stringify(dados, null, 2)
    );
}


const app = express();
app.use(express.json());


app.listen(3000, () => {
    console.log("Servidor rodando.");
})

app.get("/", (req, res) => {
    res.send("API Funcionando.");
});

//READ ALL
app.get("/usuarios", (req, res) => {
    
    const banco = lerBanco();

    res.json(banco.usuarios);
});

//CREATE
app.post("/usuarios", (req, res) => {

    const banco = lerBanco()

    const novoUsuario = {
        id: Date.now(),
        name: req.body.name
    };

    banco.usuarios.push(novoUsuario);
    salvarBanco(banco);

    res.status(201).json(novoUsuario);
});

//READ POR INDICE
app.get("/usuarios/:id" , (req , res) => {
    const banco = lerBanco();

    const usuario = banco.usuarios.find(
        u => u.id == req.params.id
    );

    if(!usuario) {
        return res.status(404).json({
            erro: "Usuário não encontrado!"
        });
    }

    res.json(usuario);

});


//UPDATE
app.put("/usuarios/:id", (req, res) => {
    const banco = lerBanco();

    const usuario = banco.usuarios.find(
        u => u.id == req.params.id
    );

    if(!usuario){
        return res.status(404).json({
            erro: "Usuário não encontrado"
        });
    }

    usuario.name = req.body.name;
    salvarBanco(banco);
    res.json(usuario);
});


//DELETE
app.delete("/usuarios/:id", (req, res) => {
    const banco = lerBanco();

    const usuariosFiltrados = banco.usuarios.filter(
        u => u.id != req.params.id
    );

    banco.usuarios = usuariosFiltrados;

    salvarBanco(banco);

    res.json({
        mensagem: "Usuário Removido"
    });

});