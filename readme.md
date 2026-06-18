# CRUD Básico com Node.js, Express e JSON

Este projeto é uma API REST simples desenvolvida com **Node.js** e **Express**, utilizando um arquivo `.json` como banco de dados para armazenar informações dos usuários.

O objetivo deste projeto é praticar os conceitos fundamentais de desenvolvimento backend, incluindo:

* Criação de APIs REST
* Métodos HTTP (GET, POST, PUT e DELETE)
* Manipulação de arquivos JSON
* Estrutura básica de um servidor Node.js
* Testes de rotas utilizando o Postman

---

## Funcionalidades

* Criar usuário
* Listar todos os usuários
* Buscar usuário por ID
* Atualizar usuário
* Remover usuário

---

## Tecnologias Utilizadas

* Node.js
* Express.js
* JavaScript
* JSON
* Postman

---

## Estrutura do Projeto

```text
crud-node/
│
├── database.json
├── server.js
├── package.json
└── README.md
```

---

## Como Baixar e Executar o Projeto

### 1. Clonar o Repositório

```bash
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
```

### 2. Acessar a Pasta do Projeto

```bash
cd NOME-DO-REPOSITORIO
```

### 3. Instalar as Dependências

```bash
npm install
```

### 4. Executar o Projeto

```bash
node server.js
```

Ou utilizando Nodemon:

```bash
nodemon server.js
```

Se tudo estiver correto, o terminal exibirá:

```text
Servidor rodando!
```

---

## Testando no Navegador

Acesse:

```text
http://localhost:3000
```

Você deverá visualizar:

```text
API Funcionando
```

---

## Testando a API com o Postman

### Baixar o Postman

Caso ainda não possua o Postman instalado:

https://www.postman.com/downloads/

Após a instalação, abra o aplicativo e siga os testes abaixo.

---

### Criar Usuário (POST)

Método:

```http
POST http://localhost:3000/usuarios
```

Body → Raw → JSON

```json
{
    "nome": "João"
}
```

Resposta esperada:

```json
{
    "id": 123456789,
    "nome": "João"
}
```

---

### Listar Usuários (GET)

Método:

```http
GET http://localhost:3000/usuarios
```

Resposta:

```json
[
    {
        "id": 123456789,
        "nome": "João"
    }
]
```

---

### Buscar Usuário por ID (GET)

Método:

```http
GET http://localhost:3000/usuarios/123456789
```

Resposta:

```json
{
    "id": 123456789,
    "nome": "João"
}
```

---

### Atualizar Usuário (PUT)

Método:

```http
PUT http://localhost:3000/usuarios/123456789
```

Body → Raw → JSON

```json
{
    "nome": "João Atualizado"
}
```

Resposta:

```json
{
    "id": 123456789,
    "nome": "João Atualizado"
}
```

---

### Remover Usuário (DELETE)

Método:

```http
DELETE http://localhost:3000/usuarios/123456789
```

Resposta:

```json
{
    "mensagem": "Usuário removido"
}
```

---

## Conceitos Praticados

Durante o desenvolvimento deste projeto foram praticados conceitos importantes para o desenvolvimento backend:

* APIs REST
* Rotas Express
* Requisições HTTP
* JSON
* CRUD
* Manipulação de arquivos
* Estruturação de projetos Node.js
* Testes com Postman

---

## Próximos Passos

Possíveis melhorias para evolução do projeto:

* Utilizar banco de dados SQLite
* Utilizar PostgreSQL
* Implementar autenticação JWT
* Migrar para TypeScript
* Aplicar arquitetura MVC
* Utilizar Prisma ORM
* Criar testes automatizados
* Containerizar com Docker

---

## Autor

Desenvolvido por João Pedro Almeida Moreira como projeto de estudos para aprofundamento em Node.js, APIs REST e desenvolvimento backend.