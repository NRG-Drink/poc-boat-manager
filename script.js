// // --- CLEAN REWRITE: login + boat table only ---
// document.addEventListener('DOMContentLoaded', () => {
//     const loginSection = document.getElementById('loginSection');
//     const loginForm = document.getElementById('loginForm');
//     const usernameInput = document.getElementById('username');
//     const userInfo = document.getElementById('userInfo');
//     const logoutBtn = document.getElementById('logoutBtn');
//     const boatForm = document.getElementById('boatForm');
//     const boatName = document.getElementById('boatName');
//     const boatType = document.getElementById('boatType');
//     const boatSeats = document.getElementById('boatSeats');
//     const boatTableBody = document.getElementById('boatTableBody');
//     const editHeader = document.getElementById('editHeader');
//     const editBoatModal = document.getElementById('editBoatModal');
//     const rentBoatModal = document.getElementById('rentBoatModal');
//     const boatList = document.getElementById('boatTable');

//     let currentUser = null;
//     let currentRole = null;
//     // Rental history helpers
//     function getRentalHistory() {
//         return JSON.parse(localStorage.getItem('rentalHistory') || '[]');
//     }
//     function setRentalHistory(history) {
//         localStorage.setItem('rentalHistory', JSON.stringify(history));
//     }

//     function getBoats() {
//         return JSON.parse(localStorage.getItem('boats') || '[]');
//     }
//     function setBoats(boats) {
//         localStorage.setItem('boats', JSON.stringify(boats));
//     }

//     function rentBoat(idx) {
//         const boats = getBoats();
//         const boat = boats[idx];
//         if (!boat.renters || boat.renters.length === 0) {
//             showRentBoatModal(idx);
//         }
//     }

//     function showRentBoatModal(idx) {
//         const boats = getBoats();
//         const boat = boats[idx];
//         const maxSeats = parseInt(boat.seats);
//         let fields = '';
//         for (let i = 1; i < maxSeats; i++) {
//             fields += `<input type='text' class='otherCustomer' placeholder='Other customer #${i}' />`;
//         }
//         rentBoatModal.innerHTML = `
//             <form id='rentBoatForm' style='margin-top:1rem;background:#f3f3f3;padding:1rem;border-radius:8px;'>
//                 <h3>Rent Boat: ${boat.name}</h3>
//                 ${fields}
//                 <button type='submit'>Confirm Rent</button>
//                 <button type='button' id='cancelRentBoat'>Cancel</button>
//             </form>
//         `;
//         rentBoatModal.style.display = 'block';
//         document.getElementById('cancelRentBoat').onclick = () => {
//             rentBoatModal.style.display = 'none';
//         };
//         document.getElementById('rentBoatForm').onsubmit = (e) => {
//             e.preventDefault();
//             const otherInputs = Array.from(document.querySelectorAll('.otherCustomer'));
//             const renters = [currentUser];
//             otherInputs.forEach(input => {
//                 const val = input.value.trim();
//                 if (val) renters.push(val);
//             });
//             boat.renters = renters;
//             // Add rental history entries for each renter
//             const history = getRentalHistory();
//             const now = new Date().toISOString();
//             renters.forEach(renter => {
//                 history.push({
//                     boatName: boat.name,
//                     customer: renter,
//                     start: now,
//                     end: null
//                 });
//             });
//             setRentalHistory(history);
//             setBoats(boats);
//             rentBoatModal.style.display = 'none';
//             loadBoats();
//         };
//     }

//     function returnBoat(idx) {
//         const boats = getBoats();
//         const boat = boats[idx];
//         if (boat.renters && boat.renters.includes(currentUser)) {
//             // Set end time for all renters of this boat
//             const history = getRentalHistory();
//             const now = new Date().toISOString();
//             if (boat.renters) {
//                 boat.renters.forEach(renter => {
//                     // Find the latest open rental for this boat and renter
//                     for (let i = history.length - 1; i >= 0; i--) {
//                         if (history[i].boatName === boat.name && history[i].customer === renter && !history[i].end) {
//                             history[i].end = now;
//                             break;
//                         }
//                     }
//                 });
//             }
//             setRentalHistory(history);
//             boat.renters = [];
//             setBoats(boats);
//             loadBoats();
//         }
//     }

//     function loadBoats() {
//         const boats = getBoats();
//         boatTableBody.innerHTML = '';
//         boats.forEach((boat, idx) => {
//             const tr = document.createElement('tr');
//             tr.innerHTML = `
//             <td class="rent-cell"></td>
//             <td class="edit-cell"></td>
//                 <td>${boat.name}</td>
//                 <td>${boat.type}</td>
//                 <td>${boat.seats}</td>
//                 <td>${boat.renters && boat.renters.length > 0 ? `Rented by ${boat.renters.join(', ')}` : 'In Dock'}</td>
//             `;
//             if (currentRole === 'customer' && (!boat.renters || boat.renters.length === 0)) {
//                 const rentBtn = document.createElement('button');
//                 rentBtn.textContent = 'Rent';
//                 rentBtn.onclick = () => rentBoat(idx);
//                 tr.querySelector('.rent-cell').appendChild(rentBtn);
//             }
//             if (currentRole === 'customer' && boat.renters && boat.renters.includes(currentUser)) {
//                 const returnBtn = document.createElement('button');
//                 returnBtn.textContent = 'Return';
//                 returnBtn.onclick = () => returnBoat(idx);
//                 tr.querySelector('.rent-cell').appendChild(returnBtn);
//             }
//             if (currentRole === 'manager') {
//                 const editBtn = document.createElement('button');
//                 editBtn.textContent = 'Edit';
//                 editBtn.onclick = () => showEditBoatForm(idx);
//                 tr.querySelector('.edit-cell').appendChild(editBtn);
//             }
//             boatTableBody.appendChild(tr);
//         });
//         // Show/hide edit column
//         editHeader.style.display = currentRole === 'manager' ? '' : 'none';
//         rentHeader.style.display = currentRole === 'customer' ? '' : 'none';
//         Array.from(document.querySelectorAll('.edit-cell')).forEach(cell => {
//             cell.style.display = currentRole === 'manager' ? '' : 'none';
//         });
//         Array.from(document.querySelectorAll('.rent-cell')).forEach(cell => {
//             cell.style.display = currentRole === 'customer' ? '' : 'none';
//         });
//     }

//     function showEditBoatForm(idx) {
//         const boats = getBoats();
//         const boat = boats[idx];
//         editBoatModal.innerHTML = `
//             <form id='editBoatForm' style='margin-top:1rem;background:#f3f3f3;padding:1rem;border-radius:8px;'>
//                 <h3>Edit Boat</h3>
//                 <input type='text' id='editBoatName' value='${boat.name}' required />
//                 <input type='text' id='editBoatType' value='${boat.type}' required />
//                 <input type='number' id='editBoatSeats' value='${boat.seats}' min='1' required />
//                 <button type='button' id='cancelEditBoat'>Cancel</button>
//                 <button type='submit'>Save</button>
//             </form>
//         `;
//         editBoatModal.style.display = 'block';
//         document.getElementById('cancelEditBoat').onclick = () => {
//             editBoatModal.style.display = 'none';
//         };
//         document.getElementById('editBoatForm').onsubmit = (e) => {
//             e.preventDefault();
//             boats[idx] = {
//                 name: document.getElementById('editBoatName').value,
//                 type: document.getElementById('editBoatType').value,
//                 seats: document.getElementById('editBoatSeats').value
//             };
//             setBoats(boats);
//             editBoatModal.style.display = 'none';
//             loadBoats();
//         };
//     }

//     boatForm.addEventListener('submit', (e) => {
//         e.preventDefault();
//         const boats = getBoats();
//         boats.push({ name: boatName.value, type: boatType.value, seats: boatSeats.value });
//         setBoats(boats);
//         boatName.value = '';
//         boatType.value = '';
//         boatSeats.value = '';
//         loadBoats();
//     });

//     function updateRoleUI() {
//         const isManager = currentRole === 'manager';
//         boatForm.style.display = isManager ? '' : 'none';
//         document.querySelector('h2').style.display = '';
//         boatList.style.display = '';
//         editBoatModal.style.display = 'none';
//         userInfo.style.display = currentUser ? '' : 'none';
//         userInfo.textContent = currentUser ? `Logged in as: ${currentUser} (${currentRole})` : '';
//         logoutBtn.style.display = currentUser ? '' : 'none';
//         loadBoats();
//     }

//     logoutBtn.onclick = () => {
//         currentUser = null;
//         currentRole = null;
//         loginSection.style.display = '';
//         userInfo.style.display = 'none';
//         logoutBtn.style.display = 'none';
//         boatForm.style.display = 'none';
//         document.querySelector('h2').style.display = 'none';
//         boatList.style.display = 'none';
//         editBoatModal.style.display = 'none';
//     };

//     loginForm.onsubmit = (e) => {
//         e.preventDefault();
//         const username = usernameInput.value.trim();
//         if (!username) return;
//         currentUser = username;
//         currentRole = username.toLowerCase() === 'manager' ? 'manager' : 'customer';
//         loginSection.style.display = 'none';
//         updateRoleUI();
//     };

//     // Hide all until login
//     boatForm.style.display = 'none';
//     document.querySelector('h2').style.display = 'none';
//     boatList.style.display = 'none';
//     editBoatModal.style.display = 'none';
//     logoutBtn.style.display = 'none';
//     userInfo.style.display = 'none';

//     loadBoats();
// });
