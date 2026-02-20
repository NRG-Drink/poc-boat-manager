// history.js - Handles rental history UI
import { getBoats } from './storage.js';

export function renderCustomerHistory(container, history, currentUser) {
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

export function renderManagerHistory(container, history) {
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
