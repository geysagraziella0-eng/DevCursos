// script.js - Lógica simples de autenticação usando localStorage

// Função para registrar usuário
function registerUser(event) {
    event.preventDefault();
    const name = document.querySelector('input[placeholder="Informe seu nome completo"]').value;
    const email = document.querySelector('input[placeholder="Informe seu e-mail"]').value;
    const password = document.querySelector('input[placeholder="Crie uma senha"]').value;
    const confirmPassword = document.querySelector('input[placeholder="Confirme a senha"]').value;
    const courseType = document.getElementById('tipoVisitante').value;
    const interestArea = document.getElementById('areaInteresse').value;

    if (password !== confirmPassword) {
        alert('As senhas não coincidem!');
        return;
    }

    // Verificar se usuário já existe
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(user => user.email === email)) {
        alert('Usuário já existe!');
        return;
    }

    // Adicionar novo usuário
    users.push({ name, email, password, courseType, interestArea });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Conta criada com sucesso!');
    window.location.href = 'login.html';
}

// Função para login
function loginUser(event) {
    event.preventDefault();
    const email = document.querySelector('input[placeholder="E-mail"]').value;
    const password = document.querySelector('input[placeholder="Senha"]').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        alert('Login bem-sucedido!');
        window.location.href = 'index.html'; // Redirecionar para página inicial ou dashboard
    } else {
        alert('Email ou senha incorretos!');
    }
}

// Função para atualizar o header baseado no status de login
function updateHeader() {
    const loggedInUser = localStorage.getItem('loggedInUser');
    const loginBtn = document.getElementById('login-btn');
    
    if (loggedInUser && loginBtn) {
        const user = JSON.parse(loggedInUser);
        // Substituir o botão por mensagem de boas-vindas e logout
        loginBtn.outerHTML = `<span class="welcome-msg">Bem-vindo, ${user.name}!</span> <button class="btn logout-btn" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Sair</button>`;
    }
}

// Logout (se precisar)
function logout() {
    localStorage.removeItem('loggedInUser');
    window.location.href = 'index.html';
}

// Adicionar event listeners quando DOM carregar
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.querySelector('form');
    if (window.location.pathname.includes('login.html')) {
        loginForm.addEventListener('submit', loginUser);
    } else if (window.location.pathname.includes('new.html')) {
        loginForm.addEventListener('submit', registerUser);
    }
    updateHeader();
});