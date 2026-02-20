// main.js - Entry point, manages navigation and view rendering
import { renderLogin, renderUserInfo } from './login.js';
import { renderBoats } from './boats.js';
import { renderCustomerHistory, renderManagerHistory } from './history.js';
import { getRentalHistory, setRentalHistory, getBoats, setBoats } from './storage.js';
import showRentBoat from './showRentBoat.js';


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
    userInfoDiv.style.marginBottom = '1rem';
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
        showRentBoat(idx, currentUser, showMain);
    },
    // onReturn
    (idx) => {
        const boats = getBoats();
        const boat = boats[idx];
        if (!boat.renters || !boat.renters.includes(currentUser)) return;
        // End history for all renters
        const history = getRentalHistory();
        const now = new Date().toISOString();
        boat.renters.forEach(renter => {
            for (let i = history.length - 1; i >= 0; i--) {
                if (history[i].boatName === boat.name && history[i].customer === renter && !history[i].end) {
                    history[i].end = now;
                    break;
                }
            }
        });
        boat.renters = [];
        setRentalHistory(history);
        setBoats(boats);
        showMain();
    },
    // onAddBoat
    (boat) => {
        const boats = getBoats();
        boats.push(boat);
        setBoats(boats);
        showMain();
    },
    // onEdit
    (idx) => {
        showEditBoat(idx);
    },
    // onRemoveBoat
    (idx) => {
        const boats = getBoats();
        boats.splice(idx, 1);
        setBoats(boats);
        showMain();
    }
);

function showEditBoat(idx) {
    const boats = getBoats();
    const boat = boats[idx];
    app.innerHTML = '';
    const backBtn = document.createElement('button');
    backBtn.textContent = 'Back';
    backBtn.onclick = showMain;
    app.appendChild(backBtn);
    const form = document.createElement('form');
    form.innerHTML = `
        <h2>Edit Boat</h2>
        <label>Name: <input type="text" id="editBoatName" value="${boat.name}" required /></label><br/>
        <label>Type: <input type="text" id="editBoatType" value="${boat.type}" required /></label><br/>
        <label>Seats: <input type="number" id="editBoatSeats" value="${boat.seats}" min="1" required /></label><br/>
        <label>Price (CHF/h): <input type="number" id="editBoatPrice" value="${boat.price ? boat.price : ''}" min="0" step="0.01" required /></label><br/>
        <button type="submit">Save</button>
    `;
    form.onsubmit = (e) => {
        e.preventDefault();
        boat.name = form.querySelector('#editBoatName').value.trim();
        boat.type = form.querySelector('#editBoatType').value.trim();
        boat.seats = form.querySelector('#editBoatSeats').value.trim();
        boat.price = form.querySelector('#editBoatPrice').value.trim();
        boats[idx] = boat;
        setBoats(boats);
        showMain();
    };
    app.appendChild(form);
}

    app.appendChild(boatsDiv);
    // History button
    if (currentRole === 'customer') {
        const btn = document.createElement('button');
        btn.textContent = 'Show My Rental History';
        btn.onclick = () => showHistory();
        app.appendChild(btn);
    } else if (currentRole === 'manager') {
        const btn = document.createElement('button');
        btn.textContent = 'Show All Rental History';
        btn.onclick = () => showHistoryAll();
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
    renderCustomerHistory(historyDiv, getRentalHistory(), currentUser);
    app.appendChild(historyDiv);
}

function showHistoryAll() {
    app.innerHTML = '';
    const backBtn = document.createElement('button');
    backBtn.textContent = 'Back';
    backBtn.onclick = showMain;
    app.appendChild(backBtn);
    const historyDiv = document.createElement('div');
    renderManagerHistory(historyDiv, getRentalHistory());
    app.appendChild(historyDiv);
}

showLogin();
