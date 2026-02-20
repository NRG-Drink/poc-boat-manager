// boats.js - Handles boat list, rent, and return UI

export function renderBoats(container, boats, currentUser, currentRole, onRent, onReturn, onAddBoat, onEdit, onRemoveBoat) {
    if (currentRole === 'manager') {
        renderManagerBoats(container, boats, onAddBoat, onEdit, onRemoveBoat);
    } else if (currentRole === 'customer') {
        renderCustomerBoats(container, boats, currentUser, onRent, onReturn);
    } else {
        container.innerHTML = '<p>No access.</p>';
    }
}

export function renderManagerBoats(container, boats, onAddBoat, onEdit, onRemoveBoat) {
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

export function renderCustomerBoats(container, boats, currentUser, onRent, onReturn) {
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
            else if (window.showRentBoat) window.showRentBoat(idx);
        };
    });
    tbody.querySelectorAll('button[data-return]').forEach(btn => {
        btn.onclick = (e) => {
            const idx = parseInt(e.target.getAttribute('data-return'), 10);
            if (onReturn) onReturn(idx);
            // No else: only renters can return, handled in main.js
        };
    });
}