// boats.js - Handles boat list, rent, and return UI

export function renderBoats(container, boats, currentUser, currentRole, onRent, onReturn, onAddBoat) {
    let html = '';
    if (currentRole === 'manager') {
        html += `<form id="boatForm">
            <input type="text" id="boatName" placeholder="Boat Name" required />
            <input type="text" id="boatType" placeholder="Boat Type" required />
            <input type="number" id="boatSeats" placeholder="Number of Seats" min="1" required />
            <button type="submit">Add Boat</button>
        </form>`;
    }
    html += `<h2>Boats</h2>
        <table id="boatTable" style="width:100%;margin-bottom:2rem;text-align:left;">
            <thead>
                <tr>
                    <th>Rent</th>
                    <th>Edit</th>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Seats</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody id="boatTableBody"></tbody>
        </table>
        <div id="editBoatModal" style="display:none;"></div>
        <div id="rentBoatModal" style="display:none;"></div>`;
    container.innerHTML = html;
    // TODO: Add event listeners for rent, return, add boat
}
