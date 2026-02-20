// storage.js - Shared localStorage helpers

export function getRentalHistory() {
    return JSON.parse(localStorage.getItem('rentalHistory') || '[]');
}
export function setRentalHistory(history) {
    localStorage.setItem('rentalHistory', JSON.stringify(history));
}
export function getBoats() {
    return JSON.parse(localStorage.getItem('boats') || '[]');
}
export function setBoats(boats) {
    localStorage.setItem('boats', JSON.stringify(boats));
}
