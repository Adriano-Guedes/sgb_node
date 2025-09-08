# 📚 SGBD Simples em Node.js

Este projeto consiste na criação de um **Sistema de Gerenciamento de Banco de Dados (SGBD)** simples utilizando **Node.js**.  
O objetivo é demonstrar conceitos básicos de manipulação de bancos e tabelas de forma prática.

---

## ⚡ Funcionalidades
- **Criação de banco de dados**
- **Criação de tabelas** com colunas dos tipos `INT` ou `VARCHAR`  
  - Definição de nome  
  - Definição de tamanho máximo de caracteres  
  - Possibilidade de marcar colunas como **chave primária (PK)**
- **Inserção de dados**  
  - O sistema identifica automaticamente as colunas da tabela  
  - Geração dinâmica de inputs para cada coluna
- **Consulta de dados**  
  - Escolha do banco e da tabela  
  - Exibição dos registros armazenados

---

## 🛠️ Tecnologias utilizadas
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [MySQL2](https://www.npmjs.com/package/mysql2)

---

## 📦 Instalação

1. Clone este repositório:
   git clone https://github.com/Adriano-Guedes/sgb_node.git
   cd sgb_node

2. Instale as dependências:
   npm install

3. Configure a conexão com o MySQL no arquivo `src/app.js` (ou em `db.js`, se estiver separado):
   "const connection = mysql.createConnection({
     host: 'localhost',
     user: 'root',
     password: 'SUA_SENHA',
     database: 'NOME_DO_BANCO'
   });"

4. Inicie o servidor:
   npm start

5. Acesse no navegador:
   http://localhost:3000

---

## 🌍 English Version

# 📚 Simple DBMS in Node.js

This project is a simple **Database Management System (DBMS)** built with **Node.js**.
It aims to demonstrate basic concepts of database and table manipulation in a practical way.

---

## ⚡ Features

* **Database creation**
* **Table creation** with columns of type `INT` or `VARCHAR`

  * Custom name definition
  * Maximum character length
  * Option to set columns as **primary keys (PK)**
* **Data insertion**

  * The system automatically detects table columns
  * Dynamic input generation for each column
* **Data querying**

  * Choose the database and table
  * Display stored records

---

## 🛠️ Built With

* [Node.js](https://nodejs.org/)
* [Express](https://expressjs.com/)
* [MySQL2](https://www.npmjs.com/package/mysql2)

---

## 📦 Installation

1. Clone this repository:
   git clone https://github.com/Adriano-Guedes/sgb_node.git
   cd sgb_node

2. Install dependencies:
   npm install

3. Configure MySQL connection in `src/app.js` (or `db.js`, if separated):
   "const connection = mysql.createConnection({
     host: 'localhost',
     user: 'root',
     password: 'YOUR_PASSWORD',
     database: 'DATABASE_NAME'
   });"

4. Start the server:
   npm start

5. Access in your browser:
   http://localhost:3000
