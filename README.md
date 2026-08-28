# Sistema de Cadastro de Clientes e Pedidos

API desenvolvida para o gerenciamento de clientes e pedidos, utilizando Node.js, Express e Supabase.

## 👥 Integrantes

- João Vitor Nogueira da Silva
- Lucas Matheus

## 🎯 Objetivo

Desenvolver uma API simples para realizar o cadastro e consulta de clientes e pedidos, utilizando banco de dados e relacionamento entre tabelas.

## 🛠️ Tecnologias utilizadas

- Node.js
- Express
- Supabase
- JavaScript
- Thunder Client

## 🏗️ Arquitetura

O projeto utiliza arquitetura em camadas, separando as responsabilidades da aplicação em:

- Routes: definição das rotas da API;
- Controllers: recebimento e tratamento das requisições;
- Services: regras e lógica da aplicação;
- Repositories: comunicação com o banco de dados;
- Database: configuração da conexão com o Supabase.

## 🗄️ Banco de dados

O sistema possui duas tabelas principais:

### Clientes

Armazena os dados dos clientes:

- ID
- Nome
- E-mail
- Telefone
- Data de criação

### Pedidos

Armazena os pedidos realizados:

- ID
- ID do cliente
- Descrição
- Valor
- Data de criação

A tabela `pedidos` possui um relacionamento com a tabela `clientes` através do campo `cliente_id`.

## 🔗 Endpoints

### Clientes

#### Listar clientes

```http
GET /clientes