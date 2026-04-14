# 🚀 DevCursos - Plataforma de Cursos de Tecnologia

O **DevCursos** é um projeto front-end que simula uma plataforma de cursos online, com foco em experiência do usuário e autenticação simples utilizando JavaScript.

🔗 Acesse o projeto online:
https://geysagraziella0-eng.github.io/DevCursos/

---

## 🎯 Objetivo

Este projeto foi desenvolvido com o objetivo de praticar:

* Estruturação de páginas web
* Estilização moderna com CSS
* Manipulação do DOM com JavaScript
* Simulação de autenticação de usuários

---

## 🔐 Sistema de Login (Destaque do Projeto)

O sistema de autenticação foi implementado utilizando **JavaScript puro** e `localStorage`, simulando o funcionamento de um sistema real.

### 📌 Como funciona

### 👤 Cadastro de usuário

Na página de cadastro (`new.html`), o usuário informa:

* Nome completo
* E-mail
* Senha
* Tipo de curso
* Área de interesse

Os dados são armazenados no navegador com:

```javascript
localStorage.setItem('users', JSON.stringify(users));
```

---

### 🔓 Login

Na página de login (`login.html`):

* O sistema verifica se o usuário existe no `localStorage`
* Compara e-mail e senha

```javascript
const user = users.find(u => u.email === email && u.password === password);
```

Se os dados estiverem corretos:

* O usuário é autenticado
* Seus dados são salvos como sessão ativa:

```javascript
localStorage.setItem('loggedInUser', JSON.stringify(user));
```

---

### 🏠 Sessão do usuário

Após login:

* O nome do usuário aparece no topo do site
* O botão de login é substituído por:

  * Mensagem de boas-vindas
  * Botão de logout

---

### 🚪 Logout

O logout remove o usuário logado:

```javascript
localStorage.removeItem('loggedInUser');
```

E redireciona para a página inicial.

---

## ⚠️ Limitações

Este sistema é apenas uma simulação, pois:

* Não utiliza banco de dados real
* Os dados ficam armazenados apenas no navegador
* Não possui criptografia de senha

👉 Ideal para fins educacionais e portfólio

---

## 🛠️ Tecnologias utilizadas

* HTML5
* CSS3
* JavaScript
* Font Awesome

---

## 📂 Estrutura do Projeto

```
📁 DevCursos
│
├── index.html
├── cursos.html
├── login.html
├── new.html
│
└── assets
    ├── css
    ├── js
    └── img
```

---

## 💡 Possíveis melhorias

* Integração com backend (PHP ou Node.js)
* Banco de dados (MySQL ou Firebase)
* Criptografia de senha
* Área do aluno
* Sistema de cursos dinâmico

---

## 👩‍💻 Desenvolvido por

**Geysa Graziella**
Estudante de Análise e Desenvolvimento de Sistemas e Técnico em Informática
