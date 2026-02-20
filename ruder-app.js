// Combined ruder-app.js - All logic in one file for file:// compatibility
// --- storage.js ---
function getRentalHistory() {
    return JSON.parse(localStorage.getItem('rentalHistory') || '[]');
}
function setRentalHistory(history) {
    localStorage.setItem('rentalHistory', JSON.stringify(history));
}
function getBoats() {
    return JSON.parse(localStorage.getItem('boats') || '[]');
}
function setBoats(boats) {
    localStorage.setItem('boats', JSON.stringify(boats));
}

// --- login.js ---
function renderLogin(container, onLogin) {
    container.innerHTML = `
        <form id="loginForm">
            <label for="username"><strong>Username:</strong></label>
            <input type="text" id="username" required />
            <button type="submit">Login</button>
        </form>
        <button id="managerLoginBtn" style="margin-top:1rem;">Login as Manager</button>
    `;
    const loginForm = container.querySelector('#loginForm');
    loginForm.onsubmit = (e) => {
        e.preventDefault();
        const username = loginForm.querySelector('#username').value.trim();
        if (!username) return;
        onLogin(username);
    };
    const managerBtn = container.querySelector('#managerLoginBtn');
    managerBtn.onclick = () => onLogin('manager');
}
function renderUserInfo(container, username, role, onLogout) {
    container.innerHTML = `
        <span id="userInfo">Logged in as: ${username} (${role})</span>
        <button id="logoutBtn">Logout</button>
    `;
    container.querySelector('#logoutBtn').onclick = onLogout;
}

// --- boats.js ---
function renderBoats(container, boats, currentUser, currentRole, onRent, onReturn, onAddBoat, onEdit, onRemoveBoat) {
    if (currentRole === 'manager') {
        renderManagerBoats(container, boats, onAddBoat, onEdit, onRemoveBoat);
    } else if (currentRole === 'customer') {
        renderCustomerBoats(container, boats, currentUser, onRent, onReturn);
    } else {
        container.innerHTML = '<p>No access.</p>';
    }
}
function renderManagerBoats(container, boats, onAddBoat, onEdit, onRemoveBoat) {
    let html = `<form id="boatForm">
        <input type="text" id="boatName" placeholder="Boat Name" required />
        <input type="text" id="boatType" placeholder="Boat Type" required />
        <input type="number" id="boatSeats" placeholder="Number of Seats" min="1" required />
        <input type="number" id="boatPrice" placeholder="Price (CHF/h)" min="0" step="0.01" required />
        <button type="submit">Add Boat</button>
    </form>`;
    html += `<h2>Boats</h2>
        <table id="boatTable" class="boatTable manager" style="width:100%;margin-bottom:2rem;text-align:left;">
            <thead>
                <tr>
                    <th>Edit</th>
                    <th>Remove</th>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Seats</th>
                    <th>Price (CHF/h)</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody id="boatTableBody"></tbody>
        </table>`;
    container.innerHTML = html;
    const tbody = container.querySelector('#boatTableBody');
    boats.forEach((boat, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><button data-edit="${idx}">Edit</button></td>
            <td><button data-remove="${idx}">Remove</button></td>
            <td>${boat.name}</td>
            <td>${boat.type}</td>
            <td>${boat.seats}</td>
            <td>${boat.price ? boat.price : ''}</td>
            <td style="word-break:break-all;white-space:pre-line;">${boat.renters && boat.renters.length > 0 ? `Rented by ${boat.renters.join(', ')}` : 'In Dock'}</td>
        `;
        tbody.appendChild(tr);
    });
    // Add event listener for add boat
    const form = container.querySelector('#boatForm');
    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            const name = form.querySelector('#boatName').value.trim();
            const type = form.querySelector('#boatType').value.trim();
            const seats = form.querySelector('#boatSeats').value.trim();
            const price = form.querySelector('#boatPrice').value.trim();
            if (!name || !type || !seats || !price) return;
            if (onAddBoat) onAddBoat({ name, type, seats, price });
        };
    }
    // Edit button logic
    tbody.querySelectorAll('button[data-edit]').forEach(btn => {
        btn.onclick = (e) => {
            const idx = parseInt(e.target.getAttribute('data-edit'), 10);
            if (onEdit) onEdit(idx);
        };
    });
    // Remove button logic
    tbody.querySelectorAll('button[data-remove]').forEach(btn => {
        btn.onclick = (e) => {
            const idx = parseInt(e.target.getAttribute('data-remove'), 10);
            if (typeof onRemoveBoat === 'function') onRemoveBoat(idx);
        };
    });
}
function renderCustomerBoats(container, boats, currentUser, onRent, onReturn) {
    let html = `<h2>Boats</h2>
        <table id="boatTable" class="boatTable customer" style="width:100%;margin-bottom:2rem;text-align:left;">
            <thead>
                <tr>
                    <th>Rent/Return</th>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Seats</th>
                    <th>Price (CHF/h)</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody id="boatTableBody"></tbody>
        </table>`;
    container.innerHTML = html;
    const tbody = container.querySelector('#boatTableBody');
    boats.forEach((boat, idx) => {
        const tr = document.createElement('tr');
        let actionCell = '';
        if (!boat.renters || boat.renters.length === 0) {
            actionCell = `<button data-rent="${idx}">Rent</button>`;
        } else if (boat.renters && boat.renters.includes(currentUser)) {
            actionCell = `<button data-return="${idx}">Return</button>`;
        }
        tr.innerHTML = `
            <td>${actionCell}</td>
            <td>${boat.name}</td>
            <td>${boat.type}</td>
            <td>${boat.seats}</td>
            <td>${boat.price ? boat.price : ''}</td>
            <td style="word-break:break-all;white-space:pre-line;">${boat.renters && boat.renters.length > 0 ? `Rented by ${boat.renters.join(', ')}` : 'In Dock'}</td>
        `;
        tbody.appendChild(tr);
    });
    // Rent/Return button logic
    tbody.querySelectorAll('button[data-rent]').forEach(btn => {
        btn.onclick = (e) => {
            const idx = parseInt(e.target.getAttribute('data-rent'), 10);
            if (onRent) onRent(idx);
        };
    });
    tbody.querySelectorAll('button[data-return]').forEach(btn => {
        btn.onclick = (e) => {
            const idx = parseInt(e.target.getAttribute('data-return'), 10);
            if (onReturn) onReturn(idx);
        };
    });
}

// --- history.js ---
function renderCustomerHistory(container, history, currentUser) {
    const filtered = history.filter(h => h.customer === currentUser);
    if (!filtered.length) {
        container.innerHTML = '<h3>My Rental History</h3><p>No rentals yet.</p>';
        return;
    }
    let html = '<h3>My Rental History</h3><table id="historyTable"><thead><tr><th>Boat</th><th>Start</th><th>End</th><th>Duration</th><th>Price</th><th>Total Price</th></tr></thead><tbody>';
    let grandTotal = 0;
    const boats = getBoats();
    filtered.slice().reverse().forEach(entry => {
        const boat = boats.find(b => b.name === entry.boatName);
        const price = boat && boat.price ? parseFloat(boat.price) : 0;
        let duration = '';
        let total = '';
        if (entry.start && entry.end) {
            const start = new Date(entry.start);
            const end = new Date(entry.end);
            const hours = Math.max((end - start) / 1000 / 3600, 0.01);
            duration = hours.toFixed(2) + ' h';
            total = (hours * price).toFixed(2);
            grandTotal += parseFloat(total);
        } else if (entry.start) {
            duration = 'Active';
            total = '';
        }
        html += `<tr><td>${entry.boatName}</td><td>${entry.start ? new Date(entry.start).toLocaleString() : ''}</td><td>${entry.end ? new Date(entry.end).toLocaleString() : (entry.start ? 'Active' : '')}</td><td>${duration}</td><td>${price.toFixed(2)}</td><td>${total}</td></tr>`;
    });
    html += '</tbody></table>';
    html += `<div style="margin-top:1rem;font-weight:bold">Grand Total: CHF ${grandTotal.toFixed(2)}</div>`;
    container.innerHTML = html;
}
function renderManagerHistory(container, history) {
    if (!history.length) {
        container.innerHTML = '<h3>All Rental History</h3><p>No rentals yet.</p>';
        return;
    }
    let html = '<h3>All Rental History</h3><table id="historyTable"><thead><tr><th>Customer</th><th>Boat</th><th>Start</th><th>End</th><th>Duration</th><th>Price</th><th>Total Price</th></tr></thead><tbody>';
    let grandTotal = 0;
    const boats = getBoats();
    history.slice().reverse().forEach(entry => {
        const boat = boats.find(b => b.name === entry.boatName);
        const price = boat && boat.price ? parseFloat(boat.price) : 0;
        let duration = '';
        let total = '';
        if (entry.start && entry.end) {
            const start = new Date(entry.start);
            const end = new Date(entry.end);
            const hours = Math.max((end - start) / 1000 / 3600, 0.01);
            duration = hours.toFixed(2) + ' h';
            total = (hours * price).toFixed(2);
            grandTotal += parseFloat(total);
        } else if (entry.start) {
            duration = 'Active';
            total = '';
        }
        html += `<tr><td>${entry.customer}</td><td>${entry.boatName}</td><td>${entry.start ? new Date(entry.start).toLocaleString() : ''}</td><td>${entry.end ? new Date(entry.end).toLocaleString() : (entry.start ? 'Active' : '')}</td><td>${duration}</td><td>${price.toFixed(2)}</td><td>${total}</td></tr>`;
    });
    html += '</tbody></table>';
    html += `<div style="margin-top:1rem;font-weight:bold">Grand Total: CHF ${grandTotal.toFixed(2)}</div>`;
    container.innerHTML = html;
}

// --- showRentBoat.js ---
function showRentBoat(idx, currentUser, showMain) {
    const boats = getBoats();
    const boat = boats[idx];
    if (boat.renters && boat.renters.length > 0) {
        alert('This boat is already rented.');
        return;
    }
    app.innerHTML = '';
    const backBtn = document.createElement('button');
    backBtn.textContent = 'Back';
    backBtn.onclick = showMain;
    app.appendChild(backBtn);
    const form = document.createElement('form');
    const maxSeats = parseInt(boat.seats);
    let fields = '';
    for (let i = 1; i < maxSeats; i++) {
        fields += `<input type="text" class="otherCustomer" placeholder="Other customer #${i}" />`;
    }
    form.innerHTML = `
        <h2>Rent Boat: ${boat.name}</h2>
        ${fields}
        <button type="submit">Confirm Rent</button>
    `;
    form.onsubmit = (e) => {
        e.preventDefault();
        const otherInputs = Array.from(form.querySelectorAll('.otherCustomer'));
        const renters = [currentUser];
        otherInputs.forEach(input => {
            const val = input.value.trim();
            if (val) renters.push(val);
        });
        if (renters.length > maxSeats) {
            alert('Too many renters for this boat!');
            return;
        }
        boat.renters = renters;
        // Add rental history entries for each renter
        const history = getRentalHistory();
        const now = new Date().toISOString();
        renters.forEach(renter => {
            history.push({
                boatName: boat.name,
                customer: renter,
                start: now,
                end: null
            });
        });
        setRentalHistory(history);
        setBoats(boats);
        showMain();
    };
    app.appendChild(form);
}

// --- main.js ---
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
