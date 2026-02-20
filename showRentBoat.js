import { getBoats, setBoats, getRentalHistory, setRentalHistory } from './storage.js';

export default function showRentBoat(idx, currentUser, showMain) {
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

