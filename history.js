// history.js - Handles rental history UI

export function renderHistory(container, history, currentUser) {
    const filtered = history.filter(h => h.customer === currentUser);
    if (!filtered.length) {
        container.innerHTML = '<h3>Rental History</h3><p>No rentals yet.</p>';
        return;
    }
    let html = '<h3>Rental History</h3><table style="width:100%;text-align:left;vertical-align:middle"><thead><tr><th>Boat</th><th>Start</th><th>End</th></tr></thead><tbody>';
    filtered.slice().reverse().forEach(entry => {
        html += `<tr><td style="text-align:left;vertical-align:middle">${entry.boatName}</td><td style="text-align:left;vertical-align:middle">${entry.start ? new Date(entry.start).toLocaleString() : ''}</td><td style="text-align:left;vertical-align:middle">${entry.end ? new Date(entry.end).toLocaleString() : (entry.start ? 'Active' : '')}</td></tr>`;
    });
    html += '</tbody></table>';
    container.innerHTML = html;
}
