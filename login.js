// login.js - Handles login/logout and user session UI

export function renderLogin(container, onLogin) {
    container.innerHTML = `
        <form id="loginForm">
            <label for="username"><strong>Username:</strong></label>
            <input type="text" id="username" required />
            <button type="submit">Login</button>
        </form>
    `;
    const loginForm = container.querySelector('#loginForm');
    loginForm.onsubmit = (e) => {
        e.preventDefault();
        const username = loginForm.querySelector('#username').value.trim();
        if (!username) return;
        onLogin(username);
    };
}

export function renderUserInfo(container, username, role, onLogout) {
    container.innerHTML = `
        <span id="userInfo">Logged in as: ${username} (${role})</span>
        <button id="logoutBtn">Logout</button>
    `;
    container.querySelector('#logoutBtn').onclick = onLogout;
}
