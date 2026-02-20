// main.js - Entry point, manages navigation and view rendering
import { renderLogin, renderUserInfo } from './login.js';
import { renderBoats } from './boats.js';
import { renderHistory } from './history.js';
import { getRentalHistory, setRentalHistory, getBoats, setBoats } from './storage.js';

const app = document.getElementById('app');
let currentUser = null;
let currentRole = null;

function showLogin() {
    renderLogin(app, (username) => {
        currentUser = username;
        currentRole = username.toLowerCase() === 'manager' ? 'manager' : 'customer';
        showMain();
    });
}

function showMain() {
    app.innerHTML = '';
    const userInfoDiv = document.createElement('div');
    renderUserInfo(userInfoDiv, currentUser, currentRole, () => {
        currentUser = null;
        currentRole = null;
        showLogin();
    });
    app.appendChild(userInfoDiv);
    // Boats view
    const boatsDiv = document.createElement('div');
    renderBoats(
    boatsDiv,
    getBoats(),
    currentUser,
    currentRole,
    // onRent
    (idx) => {
        alert('Rent logic not yet implemented');
    },
    // onReturn
    (idx) => {
        alert('Return logic not yet implemented');
    },
    // onAddBoat
    (boat) => {
        const boats = getBoats();
        boats.push(boat);
        setBoats(boats);
        showMain();
    }
);
    app.appendChild(boatsDiv);
    // History button
    if (currentRole === 'customer') {
        const btn = document.createElement('button');
        btn.textContent = 'Show My Rental History';
        btn.onclick = () => showHistory();
        app.appendChild(btn);
    }
}

function showHistory() {
    app.innerHTML = '';
    const backBtn = document.createElement('button');
    backBtn.textContent = 'Back';
    backBtn.onclick = showMain;
    app.appendChild(backBtn);
    const historyDiv = document.createElement('div');
    renderHistory(historyDiv, getRentalHistory(), currentUser);
    app.appendChild(historyDiv);
}

showLogin();
